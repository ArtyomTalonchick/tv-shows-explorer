import type { Handler } from "hono";
import { listActivityUsers } from "./_logic/_tasks/listActivityUsers";

// `GET /api/activity/users`: the users with activity and the guests as one group (`ActivityUsers`).
export const getActivityUsers: Handler = async (context) => {
    return context.json(await listActivityUsers());
};
