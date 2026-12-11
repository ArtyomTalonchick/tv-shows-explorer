import { useParams } from "react-router";
import { useHasEvents, useUsersStatus } from "~/stores/activityUsersStore";
import type { ActivityUsersStatus } from "~/types/ActivityUsersStatus";

// What the users panel shows below its header.
export type UsersContent = "loading" | "list" | "empty" | "failed";

// Whether a user is chosen: a phone then shows their history alone, without the panel.
export type UsersChoice = "none" | "chosen";

type UsePresenterResult = {
    content: UsersContent;
    choice: UsersChoice;
};

// Read users are a list, or the empty state when no one has left an event yet.
const toContent = (status: ActivityUsersStatus, hasEvents: boolean): UsersContent => {
    if (status !== "loaded") {
        return status;
    }
    return hasEvents ? "list" : "empty";
};

export const usePresenter = (): UsePresenterResult => {
    const status = useUsersStatus();
    const hasEvents = useHasEvents();
    const { id } = useParams();

    return {
        content: toContent(status, hasEvents),
        choice: id === undefined ? "none" : "chosen",
    };
};
