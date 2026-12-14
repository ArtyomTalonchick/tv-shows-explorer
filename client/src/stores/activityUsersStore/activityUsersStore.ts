import type { ActivityUsers } from "@tv-shows-explorer/shared";
import { createStore } from "zustand/vanilla";
import type { ActivityUsersStatus } from "~/types/ActivityUsersStatus";

export type ActivityUsersState = {
    usersStatus: ActivityUsersStatus;
    // The request of the users on its way, or null when none is: a new one cancels it.
    usersRequest: AbortController | null;
    // The admin token the users are read or being read by, or null before the first read: the users of another link
    // are read again.
    usersToken: string | null;
    // The guests, newest activity first.
    guests: ActivityUsers["guests"];
    // The users with an account, newest activity first.
    users: ActivityUsers["users"];
};

export const activityUsersStore = createStore<ActivityUsersState>()((): ActivityUsersState => ({
    usersStatus: "loading",
    usersRequest: null,
    usersToken: null,
    guests: [],
    users: [],
}));
