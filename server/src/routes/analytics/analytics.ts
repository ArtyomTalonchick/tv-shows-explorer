import { Hono } from "hono";
import { postAnalyticsEvents } from "./postAnalyticsEvents/postAnalyticsEvents";

// `/api/analytics`: the events the clients report of what their users do. Anyone may send them.
// prettier-ignore
export const analytics = new Hono()
    .post("/events", ...postAnalyticsEvents);
