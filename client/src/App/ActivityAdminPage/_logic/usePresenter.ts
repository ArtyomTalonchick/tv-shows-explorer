import { useEffect } from "react";
import { useLocation } from "react-router";
import { getTokenFromHash } from "~/logic/admin/getTokenFromHash";
import { loadActivityUsers } from "~/tasks/activityAdmin/loadActivityUsers";

// The users are read by the token of the link when the page opens, and again when another link is opened in the same
// tab: a new hash does not reload the page.
export const usePresenter = (): void => {
    const { hash } = useLocation();
    const token = getTokenFromHash(hash);

    useEffect(() => {
        void loadActivityUsers(token);
    }, [token]);
};
