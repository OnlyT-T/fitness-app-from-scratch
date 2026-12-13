export type RunningProgress = {
    goalId: number
    metric: 'DISTANCE' | ' DURATION' | 'PACE'
    target: number
    current: number
    percentage: number
    unit: string
    completed: boolean
}