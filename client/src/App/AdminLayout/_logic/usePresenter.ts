import { useEffect } from "react";
import { useLocation } from "react-router";
import { getTokenFromHash } from "~/logic/admin/getTokenFromHash";
import { useStatus } from "~/stores/adminStore";
import { checkAdminToken } from "~/tasks/admin/checkAdminToken";
import type { AdminStatus } from "~/types/AdminStatus";

// What the area shows below its header: the page of the address, or why it shows none.
export type AdminContent = "page" | "denied" | "failed";

// The page shows while the token is checked too: it reads its data at the same time, not after the check.
const toContent = (status: AdminStatus): AdminContent => {
    if (status === "denied" || status === "failed") {
        return status;
    }
    return "page";
};

// The token of the link is checked when the area opens, and again when another link is opened in the same tab: a new
// hash does not reload the page.
export const usePresenter = (): AdminContent => {
    const { hash } = useLocation();
    const token = getTokenFromHash(hash);
    const status = useStatus();

    useEffect(() => {
        void checkAdminToken(token);
    }, [token]);

    return toContent(status);
};
