import { HttpError } from "@tv-shows-explorer/shared";
import type { RefreshRequestHandler } from "./types";

// Sends the refresh request and answers `null` when the server refuses the token (401, 400): the session is over.
// Rejects as `refreshRequest` does when there is no answer (a network error, 5xx).
export const refreshRequestHandler: RefreshRequestHandler = async (refreshRequest) => {
    try {
        return await refreshRequest();
    } catch (error) {
        const isRefused = error instanceof HttpError && (error.status === 401 || error.status === 400);
        if (isRefused) {
            return null;
        }
        throw error;
    }
};
