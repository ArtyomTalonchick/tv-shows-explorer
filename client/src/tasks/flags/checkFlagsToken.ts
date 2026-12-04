import { HttpError } from "@tv-shows-explorer/shared";
import { getFlagsToken } from "~/lib/api";
import { setStatusInStore, setTokenInStore } from "~/stores/flagsAdminStore";

// Checks the flags token of the link the admin page was opened by: a token the server refuses is `denied`, a request
// that fails is `failed`. The token is kept for Retry.
export const checkFlagsToken = async (token: string): Promise<void> => {
    setTokenInStore(token);
    setStatusInStore("checking");
    try {
        await getFlagsToken({ token });
        setStatusInStore("valid");
    } catch (error) {
        const isRefused = error instanceof HttpError && error.status === 403;
        setStatusInStore(isRefused ? "denied" : "failed");
    }
};
