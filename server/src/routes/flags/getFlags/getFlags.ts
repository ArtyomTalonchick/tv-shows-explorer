import type { Handler } from "hono";
import { readFlags } from "~/tasks/flags/readFlags";

// `GET /api/flags`: the values of every flag (`FeatureFlags`).
export const getFlags: Handler = async (context) => {
    return context.json(await readFlags());
};
