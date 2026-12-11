import { useHasEvents, useUsersStatus } from "~/stores/activityUsersStore";
import type { ActivityUsersStatus } from "~/types/ActivityUsersStatus";

// What the users panel shows below its header.
export type UsersContent = "loading" | "list" | "empty" | "failed";

// Read users are a list, or the empty state when no one has left an event yet.
const toContent = (status: ActivityUsersStatus, hasEvents: boolean): UsersContent => {
    if (status !== "loaded") {
        return status;
    }
    return hasEvents ? "list" : "empty";
};

export const usePresenter = (): UsersContent => {
    const status = useUsersStatus();
    const hasEvents = useHasEvents();

    return toContent(status, hasEvents);
};
