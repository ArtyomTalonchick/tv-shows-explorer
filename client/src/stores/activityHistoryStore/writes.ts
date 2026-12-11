import type { ActivityEvent } from "@tv-shows-explorer/shared";
import type { ActivityHistoryStatus } from "~/types/ActivityHistoryStatus";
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
