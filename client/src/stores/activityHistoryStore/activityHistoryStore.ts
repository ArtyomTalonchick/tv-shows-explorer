import type { ActivityEvent } from "@tv-shows-explorer/shared";
import { createStore } from "zustand/vanilla";
import type { ActivityHistoryStatus } from "~/types/ActivityHistoryStatus";
import type { EarlierEventsStatus } from "~/types/EarlierEventsStatus";

export type ActivityHistoryState = {
    status: ActivityHistoryStatus;
    // The request of a history on its way, or null when none is: a new one cancels it.
    request: AbortController | null;
    // The events of the chosen user, newest first.
    events: ActivityEvent[];
    // The `before` of the earlier events, the id of the oldest one shown; null when the first event is shown.
    next: string | null;
    earlierStatus: EarlierEventsStatus;
};

export const activityHistoryStore = createStore<ActivityHistoryState>()((): ActivityHistoryState => ({
    status: "loading",
    request: null,
    events: [],
    next: null,
    earlierStatus: "idle",
}));
