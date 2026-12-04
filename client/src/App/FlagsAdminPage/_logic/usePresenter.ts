import { useEffect } from "react";
import { useLocation } from "react-router";
import { useStatus } from "~/stores/flagsAdminStore";
import { checkFlagsToken } from "~/tasks/flags/checkFlagsToken";
import type { FlagsStatus } from "~/types/FlagsStatus";

type UsePresenterResult = {
    status: FlagsStatus;
};

// The token comes in the hash of the link, `#token=…`, so it is neither sent with the page nor put in a `Referer`.
// It is checked when the page opens, and again when another link is opened in the same tab: a new hash does not
// reload the page.
export const usePresenter = (): UsePresenterResult => {
    const { hash } = useLocation();
    const token = new URLSearchParams(hash.slice(1)).get("token") ?? "";
    const status = useStatus();

    useEffect(() => {
        void checkFlagsToken(token);
    }, [token]);

    return { status };
};
