import type { ActivityEvent } from "@tv-shows-explorer/shared";
import { useStore } from "zustand";
import type { ActivityHistoryStatus } from "~/types/ActivityHistoryStatus";
import type { EarlierEventsStatus } from "~/types/EarlierEventsStatus";
import { activityHistoryStore, type ActivityHistoryState } from "./activityHistoryStore";

const status = (state: ActivityHistoryState): ActivityHistoryStatus => state.status;
export const getHistoryStatus = (): ActivityHistoryStatus => status(activityHistoryStore.getState());
export const useHistoryStatus = (): ActivityHistoryStatus => useStore(activityHistoryStore, status);

const request = (state: ActivityHistoryState): AbortController | null => state.request;
export const getHistoryRequest = (): AbortController | null => request(activityHistoryStore.getState());
export const useHistoryRequest = (): AbortController | null => useStore(activityHistoryStore, request);

const events = (state: ActivityHistoryState): ActivityEvent[] => state.events;
export const getEvents = (): ActivityEvent[] => events(activityHistoryStore.getState());
export const useEvents = (): ActivityEvent[] => useStore(activityHistoryStore, events);

const next = (state: ActivityHistoryState): string | null => state.next;
export const getNext = (): string | null => next(activityHistoryStore.getState());
export const useNext = (): string | null => useStore(activityHistoryStore, next);

const earlierStatus = (state: ActivityHistoryState): EarlierEventsStatus => state.earlierStatus;
export const getEarlierStatus = (): EarlierEventsStatus => earlierStatus(activityHistoryStore.getState());
export const useEarlierStatus = (): EarlierEventsStatus => useStore(activityHistoryStore, earlierStatus);
