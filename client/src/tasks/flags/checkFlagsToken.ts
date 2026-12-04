import { HttpError } from "@tv-shows-explorer/shared";
import { getFlagsToken } from "~/lib/api";
import { setStatusInStore } from "~/stores/flagsAdminStore";

// Checks the flags token of the link the admin page was opened by: a token the server refuses is `denied`, a request
// that fails is `failed`.
export const checkFlagsToken = async (token: string): Promise<void> => {
    setStatusInStore("checking");
    try {
        await getFlagsToken({ token });
        setStatusInStore("valid");
    } catch (error) {
        const isRefused = error instanceof HttpError && error.status === 403;
        setStatusInStore(isRefused ? "denied" : "failed");
    }
};
