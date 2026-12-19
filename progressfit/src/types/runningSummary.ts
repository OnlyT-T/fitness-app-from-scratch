export type SummaryPeriod = 'DAILY' | 'MONTHLY' | 'YEARLY' | 'ALL_TIME'

export type RunningSummaryResponse = {
    totalRuns: number
    totalDistanceKm: number
    totalDurationSec: number
    averagePaceMinPerKm: number | null
}
