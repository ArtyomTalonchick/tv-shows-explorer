import { useEffect } from "react";
import { useLocation } from "react-router";
import { getTokenFromHash } from "~/logic/admin/getTokenFromHash";
import { useStatus } from "~/stores/flagsAdminStore";
import { checkFlagsToken } from "~/tasks/flags/checkFlagsToken";
import type { FlagsStatus } from "~/types/FlagsStatus";

type UsePresenterResult = {
    status: FlagsStatus;
};

// The token of the link is checked when the page opens, and again when another link is opened in the same tab: a new
// hash does not reload the page.
export const usePresenter = (): UsePresenterResult => {
    const { hash } = useLocation();
    const token = getTokenFromHash(hash);
    const status = useStatus();

    useEffect(() => {
        void checkFlagsToken(token);
    }, [token]);

    return { status };
};
