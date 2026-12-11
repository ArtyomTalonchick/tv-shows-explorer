import { Hono } from "hono";
import { requireAdminToken } from "~/tasks/admin/requireAdminToken/requireAdminToken";
import { deleteFlagsByName } from "./deleteFlagsByName/deleteFlagsByName";
import { getFlags } from "./getFlags/getFlags";
import { putFlagsByName } from "./putFlagsByName/putFlagsByName";

// `/api/flags`: the feature flags. Anyone may read them; the clients poll them while their tab is visible. The rest
// needs the admin token in `X-Admin-Token`, 403 without it: each such route names `requireAdminToken` on its own
// line, so a route is closed only where it says so, and the reading stays open.
// prettier-ignore
export const flags = new Hono()
    .get("/", getFlags)
    .put("/:name", requireAdminToken("header"), ...putFlagsByName)
    .delete("/:name", requireAdminToken("header"), ...deleteFlagsByName);
