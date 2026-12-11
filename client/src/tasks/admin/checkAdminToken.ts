import { HttpError } from "@tv-shows-explorer/shared";
import { getAdminToken } from "~/lib/api";
import { setStatusInStore, setTokenInStore } from "~/stores/adminStore";

// Checks the admin token of the link the admin area was opened by: a token the server refuses is `denied`, a request
// that fails is `failed`. The token is kept for the requests of the pages and for Retry.
export const checkAdminToken = async (token: string): Promise<void> => {
    setTokenInStore(token);
    setStatusInStore("checking");
    try {
        await getAdminToken({ token });
        setStatusInStore("valid");
    } catch (error) {
        const isRefused = error instanceof HttpError && error.status === 403;
        setStatusInStore(isRefused ? "denied" : "failed");
    }
};
