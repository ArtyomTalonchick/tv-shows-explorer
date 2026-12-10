import type { Handler } from "hono";
import { listAnalyticsUsers } from "./_logic/_tasks/listAnalyticsUsers";

// `GET /api/analytics/users`: the users with analytics and the guests as one group (`AnalyticsUsers`).
export const getAnalyticsUsers: Handler = async (context) => {
    return context.json(await listAnalyticsUsers());
};
