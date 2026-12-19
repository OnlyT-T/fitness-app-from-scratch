import { createFileRoute, Link } from "@tanstack/react-router";

import { RunningGoalForm } from '../components/running/RunningGoalForm'
import { RunningGoalList } from '../components/running/RunningGoalList'
import { RunningActivityForm } from '../components/running/RunningActivityForm'
import { RunningActivityHistory } from '../components/running/RunningActivityHistory'
import { RunningProgressBar } from "../components/running/RunningProgressBar";
import { localUserId as userId } from '../config/localUser'

export const Route = createFileRoute("/running")({
    component: RunningPage,
});

function RunningPage() {
    return (
        <main className="main-comp">

            <header className="main-header">

                <div>
                    <h1 className="text-primary main-title">
                        Running Dashboard
                    </h1>

                    <p className="text-gray-500">
                        Track your running performance.
                    </p>
                </div>

                <Link to="/summary" className="btn-primary">
                    View Summary
                </Link>

            </header>

            {/* Running Goals Section */}
            <section className="space-y-6">

                <RunningGoalForm userId={userId} />

                <RunningGoalList userId={userId} />

            </section>

            {/* Running Activities Section */}
            <section className="space-y-6">

                <RunningActivityForm userId={userId} />

                <RunningActivityHistory userId={userId} />

            </section>


        </main>
    );
}