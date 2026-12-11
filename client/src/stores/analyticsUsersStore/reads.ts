import type { AnalyticsUsers } from "@tv-shows-explorer/shared";
import { useStore } from "zustand";
import type { AnalyticsUsersStatus } from "~/types/AnalyticsUsersStatus";
import { analyticsUsersStore, type AnalyticsUsersState } from "./analyticsUsersStore";

const usersStatus = (state: AnalyticsUsersState): AnalyticsUsersStatus => state.usersStatus;
export const getUsersStatus = (): AnalyticsUsersStatus => usersStatus(analyticsUsersStore.getState());
export const useUsersStatus = (): AnalyticsUsersStatus => useStore(analyticsUsersStore, usersStatus);

const anonymous = (state: AnalyticsUsersState): AnalyticsUsers["anonymous"] => state.anonymous;
export const getAnonymous = (): AnalyticsUsers["anonymous"] => anonymous(analyticsUsersStore.getState());
export const useAnonymous = (): AnalyticsUsers["anonymous"] => useStore(analyticsUsersStore, anonymous);

const users = (state: AnalyticsUsersState): AnalyticsUsers["users"] => state.users;
export const getUsers = (): AnalyticsUsers["users"] => users(analyticsUsersStore.getState());
export const useUsers = (): AnalyticsUsers["users"] => useStore(analyticsUsersStore, users);

const usersCount = (state: AnalyticsUsersState): number => state.users.length;
export const getUsersCount = (): number => usersCount(analyticsUsersStore.getState());
export const useUsersCount = (): number => useStore(analyticsUsersStore, usersCount);

const usersRequest = (state: AnalyticsUsersState): AbortController | null => state.usersRequest;
export const getUsersRequest = (): AbortController | null => usersRequest(analyticsUsersStore.getState());
export const useUsersRequest = (): AbortController | null => useStore(analyticsUsersStore, usersRequest);

// Whether anyone has left an event: a guest or a user.
const hasEvents = (state: AnalyticsUsersState): boolean => state.anonymous !== null || state.users.length > 0;
export const getHasEvents = (): boolean => hasEvents(analyticsUsersStore.getState());
export const useHasEvents = (): boolean => useStore(analyticsUsersStore, hasEvents);
