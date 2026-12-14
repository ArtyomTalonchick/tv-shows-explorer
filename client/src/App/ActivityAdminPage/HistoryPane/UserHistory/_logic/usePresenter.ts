import { useEffect } from "react";
import { useLocation, useParams } from "react-router";
import { getTokenFromHash } from "~/logic/admin/getTokenFromHash";
import { useHistoryStatus } from "~/stores/activityHistoryStore";
import { useGuestById, useUserById, useUsersStatus } from "~/stores/activityUsersStore";
import { ensureUserHistory } from "~/tasks/activityAdmin/ensureUserHistory";

// What the pane shows below its header: the skeleton while the history is read, then the history, or the failure.
export type HistoryBody = "loading" | "timeline" | "failed";

type UsePresenterResult = {
    body: HistoryBody;
    // The users are read and no user or guest has the id of the address, a link to someone gone or a mistyped one:
    // the page goes back to the list.
    unknown: boolean;
    // The address of the users list, with the hash of the current one: the admin token goes on with the owner.
    listTo: string;
};

// The history of the chosen user is read when they are chosen, and again for another user or another admin link.
export const usePresenter = (): UsePresenterResult => {
    // The pane shows only with an id in the address.
    const { id = "" } = useParams();
    const { hash } = useLocation();
    const token = getTokenFromHash(hash);
    const status = useHistoryStatus();
    const usersStatus = useUsersStatus();
    const user = useUserById(id);
    const guest = useGuestById(id);

    useEffect(() => {
        void ensureUserHistory({ id, token });
    }, [id, token]);

    return {
        body: status === "loaded" ? "timeline" : status,
        unknown: usersStatus === "loaded" && user === null && guest === null,
        listTo: `/admin/analytics${hash}`,
    };
};
