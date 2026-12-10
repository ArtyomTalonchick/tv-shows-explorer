import { HttpError } from "@tv-shows-explorer/shared";
import { getAdminToken } from "~/lib/api";
import { refreshFeatureFlags } from "~/lib/featureFlags";
import { setTokenInStore } from "~/stores/adminStore";
import { setStatusInStore } from "~/stores/flagsAdminStore";

// Checks the admin token of the link the admin page was opened by: a token the server refuses is `denied`, a request
// that fails is `failed`. The token is kept for Retry. The flags are read at the same time, so a valid token shows
// them as the server holds them, not the defaults of the registry until the first poll.
export const checkFlagsToken = async (token: string): Promise<void> => {
    setTokenInStore(token);
    setStatusInStore("checking");
    try {
        await Promise.all([getAdminToken({ token }), refreshFeatureFlags()]);
        setStatusInStore("valid");
    } catch (error) {
        const isRefused = error instanceof HttpError && error.status === 403;
        setStatusInStore(isRefused ? "denied" : "failed");
    }
};
