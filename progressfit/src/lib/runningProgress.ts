import { API_BASE_URL } from "./client";

import type { RunningProgress } from '../types/runningProgress'

export async function getRunningProgress(
    userId: number,
    goalId: number
): Promise<RunningProgress> {

    const url = `${API_BASE_URL}/users/${userId}/goals/${goalId}/progress`

    console.log('Running Progress URL:', url)

    const response = await fetch(
        `${API_BASE_URL}/users/${userId}/goals/${goalId}/progress`
    )

    if (!response.ok) {
        throw new Error(
            `Failed to fetch running progress: HTTP ${response.status}`
        )
    }

    return response.json()
}