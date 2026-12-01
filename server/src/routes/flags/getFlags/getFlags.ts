import type { Handler } from "hono";
import { readFlags } from "./_logic/_tasks/readFlags";

// `GET /api/flags`: the values of every flag (`FeatureFlags`).
export const getFlags: Handler = async (context) => {
    return context.json(await readFlags());
};
