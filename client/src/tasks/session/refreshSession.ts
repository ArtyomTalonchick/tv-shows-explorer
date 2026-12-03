import { postSessionRefresh, type RefreshRequestHandler } from "~/lib/api";
import { getRefreshToken, setSessionInStore } from "~/stores/sessionStore";
import { signOut } from "./signOut";

// Exchanges the kept refresh token for a new session when the access token has run out: `lib/api` calls it on a 401
// of a request of the user (`connectApiToSession` on start), so an active user stays signed in for another 30 days. It
// sends the request through `handler` of `lib/api`, which answers `null` for a token the server refuses: that signs
// the user out (`signOut`). Rejects as `handler` does when there is no answer (a network error, 5xx): the session
// stays as it was. An answer that comes after a sign-out or another
// sign-in is dropped: the store no longer holds the token it was asked for.
export const refreshSession = async (handler: RefreshRequestHandler): Promise<void> => {
    const refreshToken = getRefreshToken();
    if (refreshToken === null) {
        return;
    }

    const session = await handler(() => postSessionRefresh({ refreshToken }));
    const isSameSession = getRefreshToken() === refreshToken;
    if (!isSameSession) {
        return;
    }
    if (session === null) {
        signOut();
        return;
    }
    setSessionInStore(session);
};
