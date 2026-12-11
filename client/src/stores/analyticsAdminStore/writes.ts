import type { AnalyticsUsers } from "@tv-shows-explorer/shared";
import type { AnalyticsUsersStatus } from "~/types/AnalyticsUsersStatus";
import { analyticsAdminStore } from "./analyticsAdminStore";

export const setUsersStatusInStore = (usersStatus: AnalyticsUsersStatus): void => {
    analyticsAdminStore.setState({ usersStatus });
};

export const setUsersRequestInStore = (usersRequest: AbortController | null): void => {
    analyticsAdminStore.setState({ usersRequest });
};

export const setAnonymousInStore = (anonymous: AnalyticsUsers["anonymous"]): void => {
    analyticsAdminStore.setState({ anonymous });
};

export const setUsersInStore = (users: AnalyticsUsers["users"]): void => {
    analyticsAdminStore.setState({ users });
};
