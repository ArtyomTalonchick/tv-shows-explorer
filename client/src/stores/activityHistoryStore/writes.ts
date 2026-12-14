import type { ActivityEvent } from "@tv-shows-explorer/shared";
import type { ActivityHistoryStatus } from "~/types/ActivityHistoryStatus";
import type { EarlierEventsStatus } from "~/types/EarlierEventsStatus";
import { activityHistoryStore } from "./activityHistoryStore";

export const setHistoryStatusInStore = (status: ActivityHistoryStatus): void => {
    activityHistoryStore.setState({ status });
};

export const setHistoryRequestInStore = (request: AbortController | null): void => {
    activityHistoryStore.setState({ request });
};

export const setEventsInStore = (events: ActivityEvent[]): void => {
    activityHistoryStore.setState({ events });
};

export const setNextInStore = (next: string | null): void => {
    activityHistoryStore.setState({ next });
};

export const setEarlierStatusInStore = (earlierStatus: EarlierEventsStatus): void => {
    activityHistoryStore.setState({ earlierStatus });
};

// The earlier events go after the ones shown: the list stays newest first.
export const addEarlierEventsInStore = (earlier: ActivityEvent[]): void => {
    activityHistoryStore.setState(({ events }) => ({ events: [...events, ...earlier] }));
};
