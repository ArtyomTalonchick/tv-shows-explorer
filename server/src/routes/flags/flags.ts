import { Hono } from "hono";
import { requireFlagsToken } from "./_logic/_tasks/requireFlagsToken";
import { deleteFlagsByName } from "./deleteFlagsByName/deleteFlagsByName";
import { getFlags } from "./getFlags/getFlags";
import { getFlagsToken } from "./getFlagsToken/getFlagsToken";
import { putFlagsByName } from "./putFlagsByName/putFlagsByName";

// `/api/flags`: the feature flags. Anyone may read them; the clients poll them while their tab is visible. The rest
// needs the flags token in `X-Flags-Token`, 403 without it: each such route names `requireFlagsToken` on its own line,
// so a route is closed only where it says so, and the reading stays open.
// prettier-ignore
export const flags = new Hono()
    .get("/", getFlags)
    .get("/token", requireFlagsToken, getFlagsToken)
    .put("/:name", requireFlagsToken, ...putFlagsByName)
    .delete("/:name", requireFlagsToken, ...deleteFlagsByName);
