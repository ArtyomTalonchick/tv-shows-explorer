import { sessionResponseSchema, type RefreshBody, type SessionResponse } from "@tv-shows-explorer/shared";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

type PostSessionRefreshParams = RefreshBody & ApiOptions;

// `POST /api/session/refresh`: exchanges the refresh token for a new session. Rejects as `requestApi` does: a token
// the server refuses is a 401 or a 400.
export const postSessionRefresh = async ({
    refreshToken,
    signal,
}: PostSessionRefreshParams): Promise<SessionResponse> => {
    const body: RefreshBody = { refreshToken };

    return await requestApi("/session/refresh", sessionResponseSchema, { method: "POST", body, signal });
};
