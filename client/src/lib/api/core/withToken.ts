import type { JsonRequestInit } from "@tv-shows-explorer/shared";

// The request as the signed-in user: the access token in `Authorization: Bearer`, next to the caller's headers; with
// no token, the request as it is.
export const withToken = (init: JsonRequestInit, accessToken: string | null): JsonRequestInit => {
    if (accessToken === null) {
        return init;
    }
    const headers = new Headers(init.headers);
    headers.set("Authorization", `Bearer ${accessToken}`);
    return { ...init, headers };
};
