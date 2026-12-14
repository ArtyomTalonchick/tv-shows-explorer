import type { ActivityEvent } from "@tv-shows-explorer/shared";
import { useStore } from "zustand";
import type { ActivityHistory } from "~/types/ActivityHistory";
import type { ActivityHistoryStatus } from "~/types/ActivityHistoryStatus";
import type { EarlierEventsStatus } from "~/types/EarlierEventsStatus";
import { activityHistoryStore, type ActivityHistoryState } from "./activityHistoryStore";

// No events: one array, so a read of no history gives the same value each time.
const NO_EVENTS: ActivityEvent[] = [];

const status = (state: ActivityHistoryState): ActivityHistoryStatus => state.status;
export const getHistoryStatus = (): ActivityHistoryStatus => status(activityHistoryStore.getState());
export const useHistoryStatus = (): ActivityHistoryStatus => useStore(activityHistoryStore, status);

const request = (state: ActivityHistoryState): AbortController | null => state.request;
export const getHistoryRequest = (): AbortController | null => request(activityHistoryStore.getState());
export const useHistoryRequest = (): AbortController | null => useStore(activityHistoryStore, request);

const shownId = (state: ActivityHistoryState): string | null => state.shownId;
export const getShownId = (): string | null => shownId(activityHistoryStore.getState());
export const useShownId = (): string | null => useStore(activityHistoryStore, shownId);

const historiesToken = (state: ActivityHistoryState): string | null => state.historiesToken;
export const getHistoriesToken = (): string | null => historiesToken(activityHistoryStore.getState());
export const useHistoriesToken = (): string | null => useStore(activityHistoryStore, historiesToken);

// The history read of a user or of a guest by their id, or null when it is not read.
const historyById =
    (id: string) =>
    (state: ActivityHistoryState): ActivityHistory | null =>
        state.histories[id] ?? null;
export const getHistoryById = (id: string): ActivityHistory | null => historyById(id)(activityHistoryStore.getState());
export const useHistoryById = (id: string): ActivityHistory | null => useStore(activityHistoryStore, historyById(id));

// The events of the history shown, newest first; none when no history is shown.
const events = (state: ActivityHistoryState): ActivityEvent[] =>
    state.shownId === null ? NO_EVENTS : (state.histories[state.shownId]?.events ?? NO_EVENTS);
export const getEvents = (): ActivityEvent[] => events(activityHistoryStore.getState());
export const useEvents = (): ActivityEvent[] => useStore(activityHistoryStore, events);

// The `before` of the earlier events of the history shown; null when its first event is shown, or none is shown.
const next = (state: ActivityHistoryState): string | null =>
    state.shownId === null ? null : (state.histories[state.shownId]?.next ?? null);
export const getNext = (): string | null => next(activityHistoryStore.getState());
export const useNext = (): string | null => useStore(activityHistoryStore, next);

const earlierStatus = (state: ActivityHistoryState): EarlierEventsStatus => state.earlierStatus;
export const getEarlierStatus = (): EarlierEventsStatus => earlierStatus(activityHistoryStore.getState());
export const useEarlierStatus = (): EarlierEventsStatus => useStore(activityHistoryStore, earlierStatus);
