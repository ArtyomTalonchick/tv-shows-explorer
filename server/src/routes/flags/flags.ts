import { Hono } from "hono";
import { requireFlagsToken } from "./_logic/_tasks/requireFlagsToken/requireFlagsToken";
import { deleteFlagsByName } from "./deleteFlagsByName/deleteFlagsByName";
import { getFlags } from "./getFlags/getFlags";
import { getFlagsByNameSet } from "./getFlagsByNameSet/getFlagsByNameSet";
import { getFlagsToken } from "./getFlagsToken/getFlagsToken";
import { putFlagsByName } from "./putFlagsByName/putFlagsByName";

// `/api/flags`: the feature flags. Anyone may read them; the clients poll them while their tab is visible. The rest
// needs the flags token, 403 without it: each such route names `requireFlagsToken` on its own line, with where it
// takes the token from (`X-Flags-Token`, or `?token=` for a link), so a route is closed only where it says so, and
// the reading stays open.
// prettier-ignore
export const flags = new Hono()
    .get("/", getFlags)
    .get("/token", requireFlagsToken("header"), getFlagsToken)
    .put("/:name", requireFlagsToken("header"), ...putFlagsByName)
    .delete("/:name", requireFlagsToken("header"), ...deleteFlagsByName)
    .get("/:name/set", requireFlagsToken("query"), ...getFlagsByNameSet);
