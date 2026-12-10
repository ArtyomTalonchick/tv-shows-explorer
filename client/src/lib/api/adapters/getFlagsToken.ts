import { z } from "zod";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

type GetFlagsTokenParams = ApiOptions & {
    token: string;
};

// `GET /api/flags/token`: whether `token` opens the writes of the flags; a valid one is answered 204 with no body.
// The token goes in `X-Admin-Token`. Rejects as `requestApi` does: a missing or wrong token gets a 403.
export const getFlagsToken = async ({ token, signal }: GetFlagsTokenParams): Promise<void> => {
    await requestApi("/flags/token", z.undefined(), { headers: { "X-Admin-Token": token }, signal });
};
