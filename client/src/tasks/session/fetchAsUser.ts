import { HttpError } from "@tv-shows-explorer/shared";
import { getAccessToken } from "~/stores/sessionStore";
import { refreshSession } from "./refreshSession";

// Sends a request of the API as the signed-in user: `request` gets the kept access token and sends it
// (`getFavorites({ accessToken })`). The access token lives a minute, so a 401 refreshes the session once
// (`refreshSession`, cancelled by `signal`) and sends the request again with the new token; a refresh that brought no
// other token — refused, failed, or a guest — leaves the 401 to the caller. Rejects as `request` does.
export const fetchAsUser = async <T>(
    request: (accessToken: string | null) => Promise<T>,
    signal?: AbortSignal,
): Promise<T> => {
    const sent = getAccessToken();

    try {
        return await request(sent);
    } catch (error) {
        if (!(error instanceof HttpError && error.status === 401)) {
            throw error;
        }
        await refreshSession(signal);
        const fresh = getAccessToken();
        if (fresh === null || fresh === sent) {
            throw error;
        }
        return await request(fresh);
    }
};
