import { createFileRoute } from "@tanstack/react-router";

import { SummaryPage } from '../components/summary/SummaryPage'

export const Route = createFileRoute("/summary")({
    component: SummaryPage,
});