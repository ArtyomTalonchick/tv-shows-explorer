import { HttpError } from "@tv-shows-explorer/shared";

// Sends the refresh request and answers `null` when the server refuses the token (401, 400): the session is over.
// Rejects as `refreshRequest` does when there is no answer (a network error, 5xx). The task of the refresh sends
// `postSessionRefresh` through it, so it needs to know nothing of the server's status codes.
export const refreshRequestHandler = async <T>(refreshRequest: () => Promise<T>): Promise<T | null> => {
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
