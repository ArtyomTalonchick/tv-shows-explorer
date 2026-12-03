import { sessionResponseSchema, type Credentials, type SessionResponse } from "@tv-shows-explorer/shared";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

// `POST /api/session`: signs in with the email and the password, and answers the session. Rejects as `requestApi`
// does: a wrong email or password is a 401.
export const postSession = async ({ email, password, signal }: Credentials & ApiOptions): Promise<SessionResponse> => {
    const body: Credentials = { email, password };

    return await requestApi("/session", sessionResponseSchema, { method: "POST", body, signal });
};
