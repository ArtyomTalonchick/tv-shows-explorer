import type { ActivityUsers } from "@tv-shows-explorer/shared";
import { useStore } from "zustand";
import type { ActivityUsersStatus } from "~/types/ActivityUsersStatus";
import { activityUsersStore, type ActivityUsersState } from "./activityUsersStore";

const usersStatus = (state: ActivityUsersState): ActivityUsersStatus => state.usersStatus;
export const getUsersStatus = (): ActivityUsersStatus => usersStatus(activityUsersStore.getState());
export const useUsersStatus = (): ActivityUsersStatus => useStore(activityUsersStore, usersStatus);

const anonymous = (state: ActivityUsersState): ActivityUsers["anonymous"] => state.anonymous;
export const getAnonymous = (): ActivityUsers["anonymous"] => anonymous(activityUsersStore.getState());
export const useAnonymous = (): ActivityUsers["anonymous"] => useStore(activityUsersStore, anonymous);

const users = (state: ActivityUsersState): ActivityUsers["users"] => state.users;
export const getUsers = (): ActivityUsers["users"] => users(activityUsersStore.getState());
export const useUsers = (): ActivityUsers["users"] => useStore(activityUsersStore, users);

const usersCount = (state: ActivityUsersState): number => state.users.length;
export const getUsersCount = (): number => usersCount(activityUsersStore.getState());
export const useUsersCount = (): number => useStore(activityUsersStore, usersCount);

const usersRequest = (state: ActivityUsersState): AbortController | null => state.usersRequest;
export const getUsersRequest = (): AbortController | null => usersRequest(activityUsersStore.getState());
export const useUsersRequest = (): AbortController | null => useStore(activityUsersStore, usersRequest);

// Whether anyone has left an event: a guest or a user.
const hasEvents = (state: ActivityUsersState): boolean => state.anonymous !== null || state.users.length > 0;
export const getHasEvents = (): boolean => hasEvents(activityUsersStore.getState());
export const useHasEvents = (): boolean => useStore(activityUsersStore, hasEvents);
