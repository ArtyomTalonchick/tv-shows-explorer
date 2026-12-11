import type { AnalyticsEvent } from "@tv-shows-explorer/shared";
import type { AnalyticsHistoryStatus } from "~/types/AnalyticsHistoryStatus";
import { analyticsHistoryStore } from "./analyticsHistoryStore";

export const setHistoryStatusInStore = (status: AnalyticsHistoryStatus): void => {
    analyticsHistoryStore.setState({ status });
};

export const setHistoryRequestInStore = (request: AbortController | null): void => {
    analyticsHistoryStore.setState({ request });
};

export const setEventsInStore = (events: AnalyticsEvent[]): void => {
    analyticsHistoryStore.setState({ events });
};
