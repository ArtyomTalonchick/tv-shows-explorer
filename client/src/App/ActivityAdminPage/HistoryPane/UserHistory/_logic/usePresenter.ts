import { useEffect } from "react";
import { useLocation, useParams } from "react-router";
import { getTokenFromHash } from "~/logic/admin/getTokenFromHash";
import { useHistoryStatus } from "~/stores/activityHistoryStore";
import { loadUserHistory } from "~/tasks/activityAdmin/loadUserHistory";

type UsePresenterResult = {
    // The history is being read: the pane shows its skeleton.
    loading: boolean;
};

// The history of the chosen user is read when they are chosen, and again for another user or another admin link.
export const usePresenter = (): UsePresenterResult => {
    // The pane shows only with an id in the address.
    const { id = "" } = useParams();
    const { hash } = useLocation();
    const token = getTokenFromHash(hash);
    const status = useHistoryStatus();

    useEffect(() => {
        void loadUserHistory({ id, token });
    }, [id, token]);

    return { loading: status === "loading" };
};
