import type { ActivityUsers } from "@tv-shows-explorer/shared";
import type { ActivityUsersStatus } from "~/types/ActivityUsersStatus";
import { activityUsersStore } from "./activityUsersStore";

export const setUsersStatusInStore = (usersStatus: ActivityUsersStatus): void => {
    activityUsersStore.setState({ usersStatus });
};

export const setUsersRequestInStore = (usersRequest: AbortController | null): void => {
    activityUsersStore.setState({ usersRequest });
};

export const setAnonymousInStore = (anonymous: ActivityUsers["anonymous"]): void => {
    activityUsersStore.setState({ anonymous });
};

export const setUsersInStore = (users: ActivityUsers["users"]): void => {
    activityUsersStore.setState({ users });
};
