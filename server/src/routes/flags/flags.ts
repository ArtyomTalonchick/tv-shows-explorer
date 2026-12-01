import { Hono } from "hono";
import { requireFlagsToken } from "./_logic/_tasks/requireFlagsToken";
import { getFlags } from "./getFlags/getFlags";
import { getFlagsToken } from "./getFlagsToken/getFlagsToken";

// `/api/flags`: the feature flags. Anyone may read them; the clients poll them while their tab is visible. The rest
// needs the flags token in `X-Flags-Token`; 403 without it.
// prettier-ignore
export const flags = new Hono()
    .get("/", getFlags)
    .get("/token", requireFlagsToken, getFlagsToken);
