import type { AnalyticsEvent } from "@tv-shows-explorer/shared";
import { useStore } from "zustand";
import type { AnalyticsHistoryStatus } from "~/types/AnalyticsHistoryStatus";
import { analyticsHistoryStore, type AnalyticsHistoryState } from "./analyticsHistoryStore";

const status = (state: AnalyticsHistoryState): AnalyticsHistoryStatus => state.status;
export const getHistoryStatus = (): AnalyticsHistoryStatus => status(analyticsHistoryStore.getState());
export const useHistoryStatus = (): AnalyticsHistoryStatus => useStore(analyticsHistoryStore, status);

const request = (state: AnalyticsHistoryState): AbortController | null => state.request;
export const getHistoryRequest = (): AbortController | null => request(analyticsHistoryStore.getState());
export const useHistoryRequest = (): AbortController | null => useStore(analyticsHistoryStore, request);

const events = (state: AnalyticsHistoryState): AnalyticsEvent[] => state.events;
export const getEvents = (): AnalyticsEvent[] => events(analyticsHistoryStore.getState());
export const useEvents = (): AnalyticsEvent[] => useStore(analyticsHistoryStore, events);
