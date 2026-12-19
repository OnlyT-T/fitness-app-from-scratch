import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

import {
    getRunningActivities,
    deleteRunningActivity,
} from '../../lib/runningActivities'

type Props = {
    userId: number
}

export function RunningActivityHistory({ userId }: Props) {

    const queryClient = useQueryClient()

    const {
        data: activities = [],
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['runningActivities', userId],
        queryFn: () => getRunningActivities(userId),
    })

    const deleteMutation = useMutation({
       
        mutationFn: (activityId: number) =>
            deleteRunningActivity(userId, activityId),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['runningActivities', userId]
            })

            queryClient.invalidateQueries({
                queryKey: ['runningProgress', userId]
            })
        },
    })

    if (isLoading) {
        return <p>Loading running activities...</p>
    }

    if (isError) {
        return <p>Failed to load running activities.</p>
    }

    return (
        <section className="space-y-4">

            <h2 className="section-title">
                Running History
            </h2>

            {activities.length === 0 ? (
                <p className="empty-state">
                    No running activities yet.
                </p>
            ) : (
                <div className="card-list">

                    {activities.map((activity) => (

                        <div
                            key={activity.id}
                            className="card-surface p-5"
                        >

                            <h3 className="card-title">
                                {activity.performedAt}
                            </h3>

                            <p className='mb-4'>
                                <span className="card-description"> Distance: </span>
                                <span className="metric-value"> {activity.distanceKm} km</span>
                            </p>

                            {/* Running Metrics */}
                            <div className="rounded-xl border p-5 space-y-4">
                                <div className="grid grid-cols-2 gap-4">

                                    <div>
                                        <p className="metric-label">
                                            Duration
                                        </p>

                                        <p className="metric-value">
                                            {(activity.durationSec / 60).toFixed(1)} min
                                        </p>
                                    </div>

                                    <div>
                                        <p className="metric-label">
                                            Average Pace
                                        </p>

                                        <p className="metric-value">
                                            {activity.avgPace} min/km
                                        </p>
                                    </div>

                                    <div>
                                        <p className="metric-label">
                                            Average Speed
                                        </p>

                                        <p className="metric-value">
                                            {activity.avgSpeed} km/h
                                        </p>
                                    </div>

                                    <div>
                                        <p className="metric-label">
                                            Calories
                                        </p>

                                        <p className="metric-value">
                                            {activity.calories != null
                                                ? `${activity.calories} kcal`
                                                : '—'}
                                        </p>
                                    </div>

                                </div>
                            </div>

                            {/* Notes */}
                            {activity.notes && (
                                <p className="mt-4">
                                    <span className="card-description"> Notes: </span>
                                    <span className="metric-value"> {activity.notes}</span>
                                </p>
                            )}

                            {/* Actions */}
                            <div className="card-actions">

                                <button
                                    type="button"
                                    disabled={deleteMutation.isPending}
                                    onClick={() =>
                                        deleteMutation.mutate(activity.id)
                                    }
                                    className="btn-danger ml-auto"
                                >
                                    Delete
                                </button>

                            </div>

                        </div>
                        
                    ))}
                </div>
            )}

            {deleteMutation.isError && (
                <p className="error-message">
                    Failed to delete activity.
                </p>
            )}
            
        </section>
    )
}