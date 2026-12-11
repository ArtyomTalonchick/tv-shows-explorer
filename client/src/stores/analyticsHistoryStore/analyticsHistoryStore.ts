import type { AnalyticsEvent } from "@tv-shows-explorer/shared";
import { createStore } from "zustand/vanilla";
import type { AnalyticsHistoryStatus } from "~/types/AnalyticsHistoryStatus";

export type AnalyticsHistoryState = {
    status: AnalyticsHistoryStatus;
    // The request of a history on its way, or null when none is: a new one cancels it.
    request: AbortController | null;
    // The events of the chosen user, newest first.
    events: AnalyticsEvent[];
};

export const analyticsHistoryStore = createStore<AnalyticsHistoryState>()((): AnalyticsHistoryState => ({
    status: "loading",
    request: null,
    events: [],
}));
