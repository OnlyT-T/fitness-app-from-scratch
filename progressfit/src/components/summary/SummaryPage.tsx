import { Link } from '@tanstack/react-router'
import { localUserId } from '../../config/localUser'
import { RunningSummary } from '../running/RunningSummary'

export function SummaryPage() {
    return (
        <main className="main-comp">

            <header className="main-header">
                
                <div>
                    <h1 className="text-gradient-energy main-title">
                        Summary
                    </h1>

                    <p className="text-gray-500">
                        Display the summary of running.
                    </p>
                </div>

                <Link to="/running" className="btn-gradient">
                    Edit Running Goals & Activities
                </Link>

            </header>

            <RunningSummary userId={localUserId} />
        </main>
    )
}