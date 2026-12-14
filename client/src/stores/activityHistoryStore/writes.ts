import type { ActivityEvent } from "@tv-shows-explorer/shared";
import type { ActivityHistory } from "~/types/ActivityHistory";
import type { ActivityHistoryStatus } from "~/types/ActivityHistoryStatus";
import type { EarlierEventsStatus } from "~/types/EarlierEventsStatus";
import { activityHistoryStore } from "./activityHistoryStore";

export const setHistoryStatusInStore = (status: ActivityHistoryStatus): void => {
    activityHistoryStore.setState({ status });
};

export const setHistoryRequestInStore = (request: AbortController | null): void => {
    activityHistoryStore.setState({ request });
};

export const setShownIdInStore = (shownId: string | null): void => {
    activityHistoryStore.setState({ shownId });
};

export const setHistoriesTokenInStore = (historiesToken: string | null): void => {
    activityHistoryStore.setState({ historiesToken });
};

// Keeps the history read of a user or of a guest, in place of the one kept before.
export const setHistoryInStore = (id: string, history: ActivityHistory): void => {
    activityHistoryStore.setState(({ histories }) => ({ histories: { ...histories, [id]: history } }));
};

// Forgets every history read.
export const clearHistoriesInStore = (): void => {
    activityHistoryStore.setState({ histories: {} });
};

// The earlier events go after the ones read of the history: the list stays newest first. A history not read changes
// nothing.
export const addEarlierEventsInStore = (id: string, earlier: ActivityEvent[], next: string | null): void => {
    activityHistoryStore.setState(({ histories }) => {
        const history = histories[id];
        if (history === undefined) {
            return {};
        }
        return { histories: { ...histories, [id]: { events: [...history.events, ...earlier], next } } };
    });
};

export const setEarlierStatusInStore = (earlierStatus: EarlierEventsStatus): void => {
    activityHistoryStore.setState({ earlierStatus });
};
