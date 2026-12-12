import type { Handler } from "hono";
import { listActivityUsers } from "./_logic/_tasks/listActivityUsers";

// `GET /api/activity/users`: the guests and the users with activity (`ActivityUsers`).
export const getActivityUsers: Handler = async (context) => {
    return context.json(await listActivityUsers());
};
