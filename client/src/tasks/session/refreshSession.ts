import { HttpError } from "@tv-shows-explorer/shared";
import { postSessionRefresh } from "~/lib/api";
import { getRefreshToken, setSessionInStore } from "~/stores/sessionStore";
import { signOut } from "./signOut";

// Exchanges the kept refresh token for a new session when the access token has run out (`fetchAsUser`), so an
// active user stays signed in for another 30 days. A token the server refuses (401, 400) signs the
// user out (`signOut`); with no answer (a network error, 5xx, `signal` aborts) the session stays as it was. Never
// rejects. An answer that comes after a sign-out or another sign-in is dropped: the store no longer holds the token
// it was asked for.
export const refreshSession = async (signal?: AbortSignal): Promise<void> => {
    const refreshToken = getRefreshToken();
    if (refreshToken === null) {
        return;
    }
    const isAsked = (): boolean => getRefreshToken() === refreshToken;

    try {
        const session = await postSessionRefresh({ refreshToken, signal });
        if (isAsked()) {
            setSessionInStore(session);
        }
    } catch (error) {
        const isRefused = error instanceof HttpError && (error.status === 401 || error.status === 400);
        if (isRefused && isAsked()) {
            signOut();
        }
    }
};
