import { ANONYMOUS_ID } from "@tv-shows-explorer/shared";
import { useEffect } from "react";
import { useLocation, useParams } from "react-router";
import { getTokenFromHash } from "~/logic/admin/getTokenFromHash";
import { useHistoryStatus } from "~/stores/activityHistoryStore";
import { useUserById, useUsersStatus } from "~/stores/activityUsersStore";
import { loadUserHistory } from "~/tasks/activityAdmin/loadUserHistory";

type UsePresenterResult = {
    // The history is being read: the pane shows its skeleton.
    loading: boolean;
    // The users are read and none has the id of the address, a link to someone gone or a mistyped one: the page goes
    // back to the list.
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

    useEffect(() => {
        void loadUserHistory({ id, token });
    }, [id, token]);

    return {
        loading: status === "loading",
        unknown: usersStatus === "loaded" && id !== ANONYMOUS_ID && user === null,
        listTo: `/admin/analytics${hash}`,
    };
};
