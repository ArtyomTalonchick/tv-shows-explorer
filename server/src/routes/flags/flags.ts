import { Hono } from "hono";
import { requireAdminToken } from "~/tasks/admin/requireAdminToken/requireAdminToken";
import { deleteFlagsByName } from "./deleteFlagsByName/deleteFlagsByName";
import { getFlags } from "./getFlags/getFlags";
import { getFlagsByNameSet } from "./getFlagsByNameSet/getFlagsByNameSet";
import { getFlagsToken } from "./getFlagsToken/getFlagsToken";
import { putFlagsByName } from "./putFlagsByName/putFlagsByName";

// `/api/flags`: the feature flags. Anyone may read them; the clients poll them while their tab is visible. The rest
// needs the admin token, 403 without it: each such route names `requireAdminToken` on its own line, with where it
// takes the token from (`X-Admin-Token`, or `?token=` for a link), so a route is closed only where it says so, and
// the reading stays open.
// prettier-ignore
export const flags = new Hono()
    .get("/", getFlags)
    .get("/token", requireAdminToken("header"), getFlagsToken)
    .put("/:name", requireAdminToken("header"), ...putFlagsByName)
    .delete("/:name", requireAdminToken("header"), ...deleteFlagsByName)
    .get("/:name/set", requireAdminToken("query"), ...getFlagsByNameSet);
