import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { createRunningActivity } from '../../lib/runningActivities'
import type { RunningActivityRequest } from '../../types/runningActivity'

type Props = {
    userId: number
}

export function RunningActivityForm({ userId }: Props) {
    
    const queryClient = useQueryClient()

    const [performedAt, setPerformedAt] = useState(new Date().toLocaleDateString('en-CA'))

    const [distanceKm, setDistanceKm] = useState('')
    const [durationMin, setDurationMin] = useState('')
    const [calories, setCalories] = useState('')
    const [notes, setNotes] = useState('')

    const mutation = useMutation({
        mutationFn: (variables: {
            userId: number
            data: RunningActivityRequest
        }) => createRunningActivity(
            variables.userId,
            variables.data
        ),
        onSuccess: () => {
            
            // Update the history
            queryClient.invalidateQueries({
                queryKey: ['runningActivities', userId]
            })

            queryClient.invalidateQueries({
                queryKey: ['runningProgress', userId]
            })

            // Set input back to empty
            setDistanceKm('')
            setDurationMin('')
            setCalories('')
            setNotes('')
        },
    })

    /*
    Click SAVE button flow:
        handleSubmit() -> mutation.mutate() -> createRunningActivity() -> Spring Boot API -> PostgreSQL -> onSuccess() -> invalidateQueries()
    */
    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {

        event.preventDefault()

        const distance = Number(distanceKm)
        const minutes = Number(durationMin)

        if (!Number.isFinite(distance) || distance < 0.01 ||
            !Number.isFinite(minutes) || minutes <= 0) {
            console.error('Invalid distance or duration')
            return
        }

        if (calories !== '' && (!Number.isInteger(Number(calories)) ||
            Number(calories) < 0)
        ) {
            console.error('Invalid calories')
            return
        }

        mutation.mutate({
            userId,
            data: {
                performedAt,
                distanceKm: distance,
                durationSec: Math.round(minutes * 60),
                calories: calories === '' ? null : Number(calories),
                notes,
            },
        })
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="card-surface p-5 space-y-4"
        >

            <h2 className="section-title">
                Add Running Activity
            </h2>

            {/* Date */}
            <div className="form-field">

                <label
                    htmlFor="activity-date"
                    className="form-label"
                >
                    Date
                </label>

                <input
                    id="activity-date"
                    type="date"
                    value={performedAt}
                    onChange={(e) => setPerformedAt(e.target.value)}
                    required
                    className="form-input"
                />

            </div>

            {/* Distance and Duration */}
            <div className="grid-2-cols">

                <div className="form-field">

                    <label
                        htmlFor="activity-distance"
                        className="form-label"
                    >
                        Distance (km)
                    </label>

                    <input
                        id="activity-distance"
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={distanceKm}
                        onChange={(e) => setDistanceKm(e.target.value)}
                        required
                        placeholder="e.g. 5.5"
                        className="form-input"
                    />

                </div>

                <div className="form-field">

                    <label
                        htmlFor="activity-duration"
                        className="form-label"
                    >
                        Duration (minutes)
                    </label>

                    <input
                        id="activity-duration"
                        type="number"
                        min="0.0167"
                        step="any"
                        value={durationMin}
                        onChange={(e) => setDurationMin(e.target.value)}
                        required
                        placeholder="e.g. 30"
                        className="form-input"
                    />

                </div>

            </div>

            {/* Calories */}
            <div className="form-field">

                <label
                    htmlFor="activity-calories"
                    className="form-label"
                >
                    Calories
                    <span className="form-label-span">
                        (optional)
                    </span>
                </label>

                <input
                    id="activity-calories"
                    type="number"
                    min="0"
                    value={calories}
                    onChange={(e) => setCalories(e.target.value)}
                    placeholder="e.g. 350"
                    className="form-input"
                />

            </div>

            {/* Notes */}
            <div className="form-field">

                <label
                    htmlFor="activity-notes"
                    className="form-label"
                >
                    Notes
                    <span className="form-label-span">
                        (optional)
                    </span>
                </label>

                <textarea
                    id="activity-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    placeholder="How was your run?"
                    className="form-input"
                />

            </div>

            {/* Submit Button */}
            <button
                type="submit"
                disabled={mutation.isPending}
                className="btn-primary w-full mt-2"
            >
                {mutation.isPending ? 'Saving...' : 'Save Activity'}
            </button>

            {mutation.isError && (
                <p className="text-sm text-red-500">
                    Failed to save activity.
                </p>
            )}

        </form>
    )
}