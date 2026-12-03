import { sessionResponseSchema, type RefreshBody, type SessionResponse } from "@tv-shows-explorer/shared";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

// `POST /api/session/refresh`: exchanges the refresh token for a new session. Rejects as `requestApi` does: a token
// the server refuses is a 401 or a 400.
export const postSessionRefresh = async ({
    refreshToken,
    signal,
}: RefreshBody & ApiOptions): Promise<SessionResponse> => {
    const body: RefreshBody = { refreshToken };

    return await requestApi("/session/refresh", sessionResponseSchema, { method: "POST", body, signal });
};
