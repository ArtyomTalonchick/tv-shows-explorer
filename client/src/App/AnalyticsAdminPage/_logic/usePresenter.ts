import { useEffect } from "react";
import { useLocation } from "react-router";
import { getTokenFromHash } from "~/logic/admin/getTokenFromHash";
import { loadAnalyticsUsers } from "~/tasks/analyticsAdmin/loadAnalyticsUsers";

// The users are read by the token of the link when the page opens, and again when another link is opened in the same
// tab: a new hash does not reload the page.
export const usePresenter = (): void => {
    const { hash } = useLocation();
    const token = getTokenFromHash(hash);

    useEffect(() => {
        void loadAnalyticsUsers(token);
    }, [token]);
};
