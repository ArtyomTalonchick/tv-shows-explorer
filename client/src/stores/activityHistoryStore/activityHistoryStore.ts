import type { ActivityEvent } from "@tv-shows-explorer/shared";
import { createStore } from "zustand/vanilla";
import type { ActivityHistoryStatus } from "~/types/ActivityHistoryStatus";

export type ActivityHistoryState = {
    status: ActivityHistoryStatus;
    // The request of a history on its way, or null when none is: a new one cancels it.
    request: AbortController | null;
    // The events of the chosen user, newest first.
    events: ActivityEvent[];
};

export const activityHistoryStore = createStore<ActivityHistoryState>()((): ActivityHistoryState => ({
    status: "loading",
    request: null,
    events: [],
}));
