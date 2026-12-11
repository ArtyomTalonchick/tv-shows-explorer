import { activityUsersSchema, type ActivityUsers } from "@tv-shows-explorer/shared";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

type GetActivityUsersParams = ApiOptions & {
    token: string;
};

// `GET /api/activity/users`: the users with activity, newest activity first, and the guests as one group. The admin
// token goes in `X-Admin-Token`. Rejects as `requestApi` does: a missing or wrong token gets a 403.
export const getActivityUsers = async ({ token, signal }: GetActivityUsersParams): Promise<ActivityUsers> => {
    return await requestApi("/activity/users", activityUsersSchema, { headers: { "X-Admin-Token": token }, signal });
};
