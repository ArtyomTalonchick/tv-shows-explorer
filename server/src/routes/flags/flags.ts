import { Hono } from "hono";
import { getFlags } from "./getFlags/getFlags";

// `/api/flags`: the feature flags. Anyone may read them; the clients poll them while their tab is visible.
// prettier-ignore
export const flags = new Hono()
    .get("/", getFlags);
