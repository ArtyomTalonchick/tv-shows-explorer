import { apiSessionState } from "./apiSessionState";
import type { ApiSessionState } from "./types";

type ConfigureApiSessionParams = Pick<ApiSessionState, "getAccessToken" | "refreshSession">;

// Tells `lib/api` how to send a request of the signed-in user: the access token of the moment, and the refresh on a
// 401. Called once on start, before the first request; the core keeps no token of its own.
export const configureApiSession = ({ getAccessToken, refreshSession }: ConfigureApiSessionParams): void => {
    apiSessionState.getAccessToken = getAccessToken;
    apiSessionState.refreshSession = refreshSession;
};
