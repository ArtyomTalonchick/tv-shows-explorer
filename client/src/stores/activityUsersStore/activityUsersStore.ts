import type { ActivityUsers } from "@tv-shows-explorer/shared";
import { createStore } from "zustand/vanilla";
import type { ActivityUsersStatus } from "~/types/ActivityUsersStatus";

export type ActivityUsersState = {
    usersStatus: ActivityUsersStatus;
    // The request of the users on its way, or null when none is: a new one cancels it.
    usersRequest: AbortController | null;
    // The guests as one group, null before any guest's event.
    anonymous: ActivityUsers["anonymous"];
    // The users with an account, newest activity first.
    users: ActivityUsers["users"];
};

export const activityUsersStore = createStore<ActivityUsersState>()((): ActivityUsersState => ({
    usersStatus: "loading",
    usersRequest: null,
    anonymous: null,
    users: [],
}));
