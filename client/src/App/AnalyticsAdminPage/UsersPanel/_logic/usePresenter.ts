import { useHasEvents, useUsersStatus } from "~/stores/analyticsUsersStore";
import type { AnalyticsUsersStatus } from "~/types/AnalyticsUsersStatus";

// What the users panel shows below its header.
export type UsersContent = "loading" | "list" | "empty" | "failed";

// Read users are a list, or the empty state when no one has left an event yet.
const toContent = (status: AnalyticsUsersStatus, hasEvents: boolean): UsersContent => {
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
