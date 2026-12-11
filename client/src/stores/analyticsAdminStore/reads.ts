import type { AnalyticsUsers } from "@tv-shows-explorer/shared";
import { useStore } from "zustand";
import type { AnalyticsUsersStatus } from "~/types/AnalyticsUsersStatus";
import { analyticsAdminStore, type AnalyticsAdminState } from "./analyticsAdminStore";

const usersStatus = (state: AnalyticsAdminState): AnalyticsUsersStatus => state.usersStatus;
export const getUsersStatus = (): AnalyticsUsersStatus => usersStatus(analyticsAdminStore.getState());
export const useUsersStatus = (): AnalyticsUsersStatus => useStore(analyticsAdminStore, usersStatus);

const anonymous = (state: AnalyticsAdminState): AnalyticsUsers["anonymous"] => state.anonymous;
export const getAnonymous = (): AnalyticsUsers["anonymous"] => anonymous(analyticsAdminStore.getState());
export const useAnonymous = (): AnalyticsUsers["anonymous"] => useStore(analyticsAdminStore, anonymous);

const users = (state: AnalyticsAdminState): AnalyticsUsers["users"] => state.users;
export const getUsers = (): AnalyticsUsers["users"] => users(analyticsAdminStore.getState());
export const useUsers = (): AnalyticsUsers["users"] => useStore(analyticsAdminStore, users);

const usersCount = (state: AnalyticsAdminState): number => state.users.length;
export const getUsersCount = (): number => usersCount(analyticsAdminStore.getState());
export const useUsersCount = (): number => useStore(analyticsAdminStore, usersCount);

const usersRequest = (state: AnalyticsAdminState): AbortController | null => state.usersRequest;
export const getUsersRequest = (): AbortController | null => usersRequest(analyticsAdminStore.getState());
export const useUsersRequest = (): AbortController | null => useStore(analyticsAdminStore, usersRequest);

// Whether anyone has left an event: a guest or a user.
const hasEvents = (state: AnalyticsAdminState): boolean => state.anonymous !== null || state.users.length > 0;
export const getHasEvents = (): boolean => hasEvents(analyticsAdminStore.getState());
export const useHasEvents = (): boolean => useStore(analyticsAdminStore, hasEvents);
