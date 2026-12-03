import { sessionResponseSchema, type Credentials, type SessionResponse } from "@tv-shows-explorer/shared";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

// `POST /api/users`: makes an account with the email and the password, and answers its session. Rejects as
// `requestApi` does: an email that already has an account is a 409.
export const postUsers = async ({ email, password, signal }: Credentials & ApiOptions): Promise<SessionResponse> => {
    const body: Credentials = { email, password };

    return await requestApi("/users", sessionResponseSchema, { method: "POST", body, signal });
};
