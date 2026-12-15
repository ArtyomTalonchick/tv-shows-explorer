import { useEffect } from "react";
import { useLocation } from "react-router";
import { getTokenFromHash } from "~/utils/admin/getTokenFromHash";
import { ensureActivityUsers } from "~/tasks/activityAdmin/ensureActivityUsers";

// The users are read by the token of the link when the page first opens, and again when another link is opened in the
// same tab: a new hash does not reload the page.
export const usePresenter = (): void => {
    const { hash } = useLocation();
    const token = getTokenFromHash(hash);

    useEffect(() => {
        void ensureActivityUsers(token);
    }, [token]);
};
