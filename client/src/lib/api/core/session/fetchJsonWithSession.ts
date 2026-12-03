import { fetchJson, HttpError, type JsonRequestInit } from "@tv-shows-explorer/shared";
import type { z } from "zod";
import { apiSessionState } from "./apiSessionState";
import { getInitWithSession } from "./getInitWithSession";
import { refreshSessionOnce } from "./refreshSessionOnce";

// `fetchJson` as the signed-in user: the request goes with the access token of the moment (`getInitWithSession`).
// The access token lives a minute, so a 401 refreshes the session once (`refreshSessionOnce`) and sends the request
// again; a token changed meanwhile by another request's refresh is used at once, with no refresh of its own. A
// refresh that brought no other token — refused, failed, or a guest — leaves the 401 to the caller. Rejects as
// `fetchJson` does.
export const fetchJsonWithSession: typeof fetchJson = async <S extends z.ZodType>(
    url: string,
    schema: S,
    init: JsonRequestInit = {},
): Promise<z.output<S>> => {
    const send = (): Promise<z.output<S>> => fetchJson(url, schema, getInitWithSession(init));

    const sent = apiSessionState.getAccessToken();
    try {
        return await send();
    } catch (error) {
        if (!(error instanceof HttpError && error.status === 401)) {
            throw error;
        }
        if (apiSessionState.getAccessToken() === sent) {
            await refreshSessionOnce();
        }
        const fresh = apiSessionState.getAccessToken();
        if (fresh === null || fresh === sent) {
            throw error;
        }
        return await send();
    }
};
