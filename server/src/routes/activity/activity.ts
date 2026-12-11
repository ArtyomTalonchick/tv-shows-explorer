import { Hono } from "hono";
import { requireAdminToken } from "~/tasks/admin/requireAdminToken/requireAdminToken";
import { getActivityUsers } from "./getActivityUsers/getActivityUsers";
import { getActivityUsersByIdEvents } from "./getActivityUsersByIdEvents/getActivityUsersByIdEvents";
import { postActivityEvents } from "./postActivityEvents/postActivityEvents";

// `/api/activity`: the events the clients report of what their users do. Anyone may send them; reading them needs
// the admin token in `X-Admin-Token`, 403 without it, named on the line of each route that reads.
// prettier-ignore
export const activity = new Hono()
    .post("/events", ...postActivityEvents)
    .get("/users", requireAdminToken("header"), getActivityUsers)
    .get("/users/:id/events", requireAdminToken("header"), ...getActivityUsersByIdEvents);
