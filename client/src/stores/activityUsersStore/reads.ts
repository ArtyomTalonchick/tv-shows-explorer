import type { ActivityUsers } from "@tv-shows-explorer/shared";
import { useStore } from "zustand";
import type { ActivityUsersStatus } from "~/types/ActivityUsersStatus";
import { activityUsersStore, type ActivityUsersState } from "./activityUsersStore";

// A user with an account, as the users list has them.
type ActivityUser = ActivityUsers["users"][number];

// A guest, as the users list has them.
type ActivityGuest = ActivityUsers["guests"][number];

const usersStatus = (state: ActivityUsersState): ActivityUsersStatus => state.usersStatus;
export const getUsersStatus = (): ActivityUsersStatus => usersStatus(activityUsersStore.getState());
export const useUsersStatus = (): ActivityUsersStatus => useStore(activityUsersStore, usersStatus);

const guests = (state: ActivityUsersState): ActivityUsers["guests"] => state.guests;
export const getGuests = (): ActivityUsers["guests"] => guests(activityUsersStore.getState());
export const useGuests = (): ActivityUsers["guests"] => useStore(activityUsersStore, guests);

const guestsCount = (state: ActivityUsersState): number => state.guests.length;
export const getGuestsCount = (): number => guestsCount(activityUsersStore.getState());
export const useGuestsCount = (): number => useStore(activityUsersStore, guestsCount);

const users = (state: ActivityUsersState): ActivityUsers["users"] => state.users;
export const getUsers = (): ActivityUsers["users"] => users(activityUsersStore.getState());
export const useUsers = (): ActivityUsers["users"] => useStore(activityUsersStore, users);

const usersCount = (state: ActivityUsersState): number => state.users.length;
export const getUsersCount = (): number => usersCount(activityUsersStore.getState());
export const useUsersCount = (): number => useStore(activityUsersStore, usersCount);

const usersRequest = (state: ActivityUsersState): AbortController | null => state.usersRequest;
export const getUsersRequest = (): AbortController | null => usersRequest(activityUsersStore.getState());
export const useUsersRequest = (): AbortController | null => useStore(activityUsersStore, usersRequest);

const usersToken = (state: ActivityUsersState): string | null => state.usersToken;
export const getUsersToken = (): string | null => usersToken(activityUsersStore.getState());
export const useUsersToken = (): string | null => useStore(activityUsersStore, usersToken);

// Whether anyone has left an event: a guest or a user.
const hasEvents = (state: ActivityUsersState): boolean => state.guests.length > 0 || state.users.length > 0;
export const getHasEvents = (): boolean => hasEvents(activityUsersStore.getState());
export const useHasEvents = (): boolean => useStore(activityUsersStore, hasEvents);

// A user with an account by their id, or null when there is none such, or the users are not read yet.
const userById =
    (id: string) =>
    (state: ActivityUsersState): ActivityUser | null =>
        state.users.find((user) => user.id === id) ?? null;
export const getUserById = (id: string): ActivityUser | null => userById(id)(activityUsersStore.getState());
export const useUserById = (id: string): ActivityUser | null => useStore(activityUsersStore, userById(id));

// A guest by their id, or null when there is none such, or the users are not read yet.
const guestById =
    (id: string) =>
    (state: ActivityUsersState): ActivityGuest | null =>
        state.guests.find((guest) => guest.id === id) ?? null;
export const getGuestById = (id: string): ActivityGuest | null => guestById(id)(activityUsersStore.getState());
export const useGuestById = (id: string): ActivityGuest | null => useStore(activityUsersStore, guestById(id));
