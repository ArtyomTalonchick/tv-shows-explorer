import { z } from "zod";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

type GetAdminTokenParams = ApiOptions & {
    token: string;
};

// `GET /api/admin/token`: whether `token` opens the admin area; a valid one is answered 204 with no body.
// The token goes in `X-Admin-Token`. Rejects as `requestApi` does: a missing or wrong token gets a 403.
export const getAdminToken = async ({ token, signal }: GetAdminTokenParams): Promise<void> => {
    await requestApi("/admin/token", z.undefined(), { headers: { "X-Admin-Token": token }, signal });
};
