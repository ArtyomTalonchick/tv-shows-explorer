import type { JsonRequestInit } from "@tv-shows-explorer/shared";
import { apiSessionState } from "./apiSessionState";

// The request as the signed-in user: the access token of the moment in `Authorization: Bearer`, next to the caller's
// headers; with no token (a guest), the request as it is.
export const getInitWithSession = (init: JsonRequestInit): JsonRequestInit => {
    const accessToken = apiSessionState.getAccessToken();
    if (accessToken === null) {
        return init;
    }
    const headers = new Headers(init.headers);
    headers.set("Authorization", `Bearer ${accessToken}`);
    return { ...init, headers };
};
