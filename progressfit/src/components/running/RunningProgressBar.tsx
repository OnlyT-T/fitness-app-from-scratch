import { useQuery } from "@tanstack/react-query";

import { getRunningProgress } from '../../lib/runningProgress'

type Props = {
    userId: number
    goalId: number
}

export function RunningProgressBar({ userId, goalId }: Props) {

    const {
        data: progress,
        isLoading,
        isError,
        error
    } = useQuery({
        queryKey: ['runningProgress', userId, goalId],
        queryFn: () => getRunningProgress(userId, goalId),
    })

    if(isLoading) {
        return <p>Loading progress...</p>
    }

    if (isError) {
        console.error('Running Progress Error:', error)

        return (
            <p className="text-red-500">
                {error.message}
            </p>
        )
    }

    if (!progress) {
        return <p>No progress data available.</p>
    }

    const barWidth = Math.min(
        Math.max(progress.percentage, 0),
    )

    return (
        <div className="rounded-xl border p-5 space-y-4">

            <div className="flex justify-between items-center">

                <h3 className="text-lg font-semibold">
                    {progress.metric} GOAL
                </h3>

                <span className="font-bold">
                    {progress.percentage}%
                </span>

            </div>

            <div className="h-4 rounded-full w-full overflow-hidden roudned-full bg-gray-700">

                <div className="h-full rounded-full bg-primary transition-all duration-500"

                style={{ width: `${barWidth}%` }} // Flexible width of the highlighted bar to show the percentage of completion

            />

            </div>

            <div className="flex justify-between text-sm">

                <span>
                    {progress.current} / {progress.target} {progress.unit}
                </span>

                <span>
                    {progress.completed ? 'Completed ✅' : 'In Progress'}
                </span>

            </div>

        </div>
    )
}