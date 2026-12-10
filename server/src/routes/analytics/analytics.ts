import { Hono } from "hono";
import { requireAdminToken } from "~/tasks/admin/requireAdminToken/requireAdminToken";
import { getAnalyticsUsers } from "./getAnalyticsUsers/getAnalyticsUsers";
import { getAnalyticsUsersByIdEvents } from "./getAnalyticsUsersByIdEvents/getAnalyticsUsersByIdEvents";
import { postAnalyticsEvents } from "./postAnalyticsEvents/postAnalyticsEvents";

// `/api/analytics`: the events the clients report of what their users do. Anyone may send them; reading them needs
// the admin token in `X-Admin-Token`, 403 without it, named on the line of each route that reads.
// prettier-ignore
export const analytics = new Hono()
    .post("/events", ...postAnalyticsEvents)
    .get("/users", requireAdminToken("header"), getAnalyticsUsers)
    .get("/users/:id/events", requireAdminToken("header"), ...getAnalyticsUsersByIdEvents);
