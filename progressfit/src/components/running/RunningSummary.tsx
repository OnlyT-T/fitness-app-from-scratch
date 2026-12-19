import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getRunningSummary, formatRunTime } from '../../lib/runningSummary'
import type { SummaryPeriod } from '../../types/runningSummary'

const periods: { value: SummaryPeriod, label: string }[] = [
    { value: 'DAILY', label: 'Daily' },
    { value: 'MONTHLY', label: 'Monthly' },
    { value: 'YEARLY', label: 'Yearly' },
    { value: 'ALL_TIME', label: 'All Time' },
]

function localToday() {
    const now = new Date()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    return `${now.getFullYear()}-${month}-${day}`
}

// Total seconds / total km weights each kilometre equally across all runs.
function formatSummaryPace(durationSec: number, distanceKm: number): string {
    if (distanceKm <= 0 || durationSec <= 0) return '--'

    const secondsPerKm = Math.round(durationSec / distanceKm)
    if (!Number.isFinite(secondsPerKm) || secondsPerKm <= 0) return '--'

    const minutes = Math.floor(secondsPerKm / 60)
    const seconds = String(secondsPerKm % 60).padStart(2, '0')

    return `${minutes}:${seconds} min/km`
}

export function RunningSummary({ userId }: { userId: number }) {
    const [period, setPeriod] = useState<SummaryPeriod>('ALL_TIME')
    const [day, setDay] = useState(localToday)
    const [month, setMonth] = useState(day.slice(0, 7))
    const [year, setYear] = useState(day.slice(0, 4))

    // Send one ISO date in the selected period. Spring determines its boundaries.
    let date = ''
    if (period === 'DAILY') date = day
    if (period === 'MONTHLY' && /^[1-9]\d{3}-(0[1-9]|1[0-2])$/.test(month)) date = `${month}-01`
    if (period === 'YEARLY' && /^[1-9]\d{3}$/.test(year)) date = `${year}-01-01`

    const valid = period === 'ALL_TIME' || date !== ''
    const summary = useQuery({
        queryKey: ['runningSummary', userId, period, date],
        queryFn: ({ signal }) => getRunningSummary(userId, period, date, signal),
        enabled: valid,
        // Runs can change on /running while this page is unmounted.
        refetchOnMount: 'always',
    })

    const data = summary.data
    const metrics = data ? [
        ['Total Distance', `${data.totalDistanceKm.toFixed(2)} km`],
        ['Total Duration', formatRunTime(data.totalDurationSec)],
        ['Average Pace', formatSummaryPace(data.totalDurationSec, data.totalDistanceKm)],
        ['Total Runs', String(data.totalRuns)],
    ] : []

    return (
        <section className="space-y-4" aria-label="Running summary">
            <h2 className="section-title">Running Summary</h2>
            <div className="grid-2-cols">
                <label className="form-field">
                    <span className="form-label">Period</span>
                    <select className="form-input" value={period}
                        onChange={event => setPeriod(event.target.value as SummaryPeriod)}>
                        {periods.map(option => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                    </select>
                </label>
                {period === 'DAILY' && (
                    <label className="form-field">
                        <span className="form-label">Date</span>
                        <input className="form-input scheme-dark" type="date" value={day}
                            onChange={event => setDay(event.target.value)} />
                    </label>
                )}
                {period === 'MONTHLY' && (
                    <label className="form-field">
                        <span className="form-label">Month</span>
                        <input className="form-input scheme-dark" type="month" value={month}
                            placeholder="YYYY-MM" onChange={event => setMonth(event.target.value)} />
                    </label>
                )}
                {period === 'YEARLY' && (
                    <label className="form-field">
                        <span className="form-label">Year</span>
                        <input className="form-input" type="number" min="1000" max="9999"
                            value={year} onChange={event => setYear(event.target.value)} />
                    </label>
                )}
            </div>
            <div aria-live="polite" aria-busy={summary.isFetching}>
                {!valid && <p className="empty-state">Choose a valid date, month or year.</p>}
                {valid && summary.isPending && <p className="empty-state">Loading summary…</p>}
                {valid && summary.isError && (
                    <div className="card-actions">
                        <p className="error-message">
                            {data ? 'Could not refresh. Showing previous totals.' : 'Could not load summary.'}
                        </p>
                        <button type="button" className="btn-danger" disabled={summary.isFetching}
                            onClick={() => void summary.refetch()}>Retry</button>
                    </div>
                )}
                {valid && data && (
                    <>
                        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {metrics.map(([label, value], index) => (
                                <div className="card-surface" key={label}>
                                    <dt className="metric-label">{label}</dt>
                                    <dd className={`metric-value mt-2 text-lg tabular-nums
                                                    ${index % 2 === 0 ? 'text-primary' : 'text-accent'}
                                                  `}>
                                        {value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                        {data.totalRuns === 0 && <p className="empty-state">No runs in this period.</p>}
                    </>
                )}
            </div>
        </section>
    )
}
