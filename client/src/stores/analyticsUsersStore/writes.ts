import type { AnalyticsUsers } from "@tv-shows-explorer/shared";
import type { AnalyticsUsersStatus } from "~/types/AnalyticsUsersStatus";
import { analyticsUsersStore } from "./analyticsUsersStore";

export const setUsersStatusInStore = (usersStatus: AnalyticsUsersStatus): void => {
    analyticsUsersStore.setState({ usersStatus });
};

export const setUsersRequestInStore = (usersRequest: AbortController | null): void => {
    analyticsUsersStore.setState({ usersRequest });
};

export const setAnonymousInStore = (anonymous: AnalyticsUsers["anonymous"]): void => {
    analyticsUsersStore.setState({ anonymous });
};

export const setUsersInStore = (users: AnalyticsUsers["users"]): void => {
    analyticsUsersStore.setState({ users });
};
