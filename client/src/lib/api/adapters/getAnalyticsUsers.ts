import { analyticsUsersSchema, type AnalyticsUsers } from "@tv-shows-explorer/shared";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

type GetAnalyticsUsersParams = ApiOptions & {
    token: string;
};

// `GET /api/analytics/users`: the users with analytics, newest activity first, and the guests as one group. The admin
// token goes in `X-Admin-Token`. Rejects as `requestApi` does: a missing or wrong token gets a 403.
export const getAnalyticsUsers = async ({ token, signal }: GetAnalyticsUsersParams): Promise<AnalyticsUsers> => {
    return await requestApi("/analytics/users", analyticsUsersSchema, { headers: { "X-Admin-Token": token }, signal });
};
