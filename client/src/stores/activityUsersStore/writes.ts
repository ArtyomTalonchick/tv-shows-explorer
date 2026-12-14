import type { ActivityUsers } from "@tv-shows-explorer/shared";
import type { ActivityUsersStatus } from "~/types/ActivityUsersStatus";
import { activityUsersStore } from "./activityUsersStore";

export const setUsersStatusInStore = (usersStatus: ActivityUsersStatus): void => {
    activityUsersStore.setState({ usersStatus });
};

export const setUsersRequestInStore = (usersRequest: AbortController | null): void => {
    activityUsersStore.setState({ usersRequest });
};

export const setUsersTokenInStore = (usersToken: string | null): void => {
    activityUsersStore.setState({ usersToken });
};

export const setGuestsInStore = (guests: ActivityUsers["guests"]): void => {
    activityUsersStore.setState({ guests });
};

export const setUsersInStore = (users: ActivityUsers["users"]): void => {
    activityUsersStore.setState({ users });
};
