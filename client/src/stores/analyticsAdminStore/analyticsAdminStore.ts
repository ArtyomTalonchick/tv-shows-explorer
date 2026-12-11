import type { AnalyticsUsers } from "@tv-shows-explorer/shared";
import { createStore } from "zustand/vanilla";
import type { AnalyticsUsersStatus } from "~/types/AnalyticsUsersStatus";

export type AnalyticsAdminState = {
    usersStatus: AnalyticsUsersStatus;
    // The request of the users on its way, or null when none is: a new one cancels it.
    usersRequest: AbortController | null;
    // The guests as one group, null before any guest's event.
    anonymous: AnalyticsUsers["anonymous"];
    // The users with an account, newest activity first.
    users: AnalyticsUsers["users"];
};

export const analyticsAdminStore = createStore<AnalyticsAdminState>()((): AnalyticsAdminState => ({
    usersStatus: "loading",
    usersRequest: null,
    anonymous: null,
    users: [],
}));
