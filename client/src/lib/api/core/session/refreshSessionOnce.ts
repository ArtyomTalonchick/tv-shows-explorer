import { apiSessionState } from "./apiSessionState";

// Refreshes the session given to `configureApiSession`, or waits for the refresh that already runs, so requests
// answered 401 at once send one refresh. Never rejects: a refresh that fails brings no new token, and the request
// that asked for it gets its 401.
export const refreshSessionOnce = async (): Promise<void> => {
    apiSessionState.refresh ??= (async (): Promise<void> => {
        try {
            await apiSessionState.refreshSession();
        } catch {
            // No new token: `fetchJsonWithSession` leaves the 401 to its caller.
        } finally {
            apiSessionState.refresh = null;
        }
    })();

    await apiSessionState.refresh;
};
