import { API_BASE_URL } from "./client";

import type { RunningSummaryResponse, SummaryPeriod } from '../types/runningSummary'

export async function getRunningSummary(
    userId: number,
    period: SummaryPeriod,
    date: string,
    signal?: AbortSignal,
): Promise<RunningSummaryResponse> {
    const params = new URLSearchParams({ period })
    if (period !== 'ALL_TIME') params.set('date', date)

    const response = await fetch(`${API_BASE_URL}/users/${userId}/running-summary?${params}`, { signal })
    if (!response.ok) throw new Error(`Running summary failed (HTTP ${response.status})`)
    return response.json()
}

export function formatRunTime(seconds: number): string {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const remaining = seconds % 60
    const parts = []
    if (hours) parts.push(`${hours}h`)
    if (minutes || hours) parts.push(`${minutes}m`)
    if (remaining || !parts.length) parts.push(`${remaining}s`)
    return parts.join(' ')
}
