import { createStore } from "zustand/vanilla";
import type { ActivityHistory } from "~/types/ActivityHistory";
import type { ActivityHistoryStatus } from "~/types/ActivityHistoryStatus";
import type { EarlierEventsStatus } from "~/types/EarlierEventsStatus";

export type ActivityHistoryState = {
    // Where the history asked for last is.
    status: ActivityHistoryStatus;
    // The request of a history on its way, or null when none is: a new one cancels it.
    request: AbortController | null;
    // The histories read, by the id of their user or guest: one chosen again shows at once, with no request.
    histories: Record<string, ActivityHistory>;
    // The id of the history shown, or null when none is read yet.
    shownId: string | null;
    // The admin token the histories are read by, or null before the first: another link reads them again.
    historiesToken: string | null;
    earlierStatus: EarlierEventsStatus;
};

export const activityHistoryStore = createStore<ActivityHistoryState>()((): ActivityHistoryState => ({
    status: "loading",
    request: null,
    histories: {},
    shownId: null,
    historiesToken: null,
    earlierStatus: "idle",
}));
