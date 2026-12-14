import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import {
    createRunningGoal,
    type GoalMetric,
    type RunningGoalRequest,
} from '../../lib/runningGoals'

type Props = {
    userId: number
}

const units: Record<GoalMetric, RunningGoalRequest['unit']> = {
    DISTANCE: 'km',
    DURATION: 'minutes',
    PACE: 'min/km',
}

export function RunningGoalForm({ userId }: Props) {
    const queryClient = useQueryClient()

    const [metric, setMetric] = useState<GoalMetric>('DISTANCE')
    const [target, setTartget] = useState('')
    const [start_date, setStartDate] = useState('')
    const [end_date, setEndDate] = useState('')

    // Đây là React Query hook dùng cho những thao tác thay đổi dữ liệu.
    // Giúp quản lí loading/error mà không cần tự tạo nhiều biến useState()
    const createMutation = useMutation({
        mutationFn: (goal: RunningGoalRequest) =>
            createRunningGoal(userId, goal),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['running-goals', userId],
            })

            setTartget('')
        },
    })

    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault()

        const goal: RunningGoalRequest = {
            category: 'RUNNING',
            exercise: null,
            metric,
            target: Number(target),
            unit:units[metric],
            start_date,
            end_date,
        }

        // React Query thực hiện HTTP POST
        // Đồng thời cung cấp các trạng thái: isPending, isSuccess, isError
        createMutation.mutate(goal)
    }

    return(
        <section className="card-surface p-5">

            <form
                onSubmit={handleSubmit} 
                className="space-y-4"
            >

                <h2 className="section-title">
                    Create Running Goal
                </h2>

                <div className="form-field">
                    <label className="form-label">
                        Metric
                    </label>

                    <select
                        value={metric}
                        onChange={(event) =>
                            setMetric(event.target.value as GoalMetric)
                        }
                        className="form-input">
                            <option value="DISTANCE">Distance</option>
                            <option value="DURATION">Duration</option>
                            <option value="PACE">Pace</option>
                    </select>
                </div>

                <div className="form-field">
                    <label className="form-label">
                        Target ({units[metric]})
                    </label>

                    <input type="number"
                           min="0.01"
                           step="any"
                           required
                           value={target}
                           onChange={(event) => setTartget(event.target.value)}
                           className="form-input"
                           placeholder="Enter your target"
                    />
                </div>

                <div className="grid-2-cols">
                    <div className="form-field">
                        <label className="form-label">Start Date</label>

                        <input type="date"
                               required
                               value={start_date}
                               onChange={(event) =>
                                setStartDate(event.target.value)
                               }
                               className="form-input"
                        />
                    </div>

                    <div className="form-field">
                        <label className="form-label">End Date</label>

                        <input type="date"
                               required
                               min={start_date || undefined}
                               value={end_date}
                               onChange={(event) =>
                                setEndDate(event.target.value)
                               }
                               className="form-input"
                        />
                    </div>
                </div>

                    {createMutation.isError && (
                        <p className="text-red-400">
                            {createMutation.error.message}
                        </p>
                    )}

                    <button type="submit"
                            disabled={createMutation.isPending}
                            className="rounded-lg bg-primary px-5 py-3 font-semibold text-black disabled:opacity-50"
                    >
                        {createMutation.isPending ? 'Creating...' : 'Create Goal'}
                    </button>
            </form>
        </section>
    )
}