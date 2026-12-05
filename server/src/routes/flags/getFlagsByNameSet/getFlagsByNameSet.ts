import { z } from "zod";
import { withValid } from "~/tasks/validation/withValid";
import { readFlags } from "~/tasks/flags/readFlags";
import { resetFeatureFlag } from "~/tasks/flags/resetFeatureFlag";
import { setFeatureFlag } from "~/tasks/flags/setFeatureFlag";
import { flagParamsSchema } from "../flagParamsSchema";
import { flagQuerySchema } from "./flagQuerySchema";
import { parseFlagValue } from "./_logic/parseFlagValue";

// `GET /api/flags/:name/set?value=…`: the write of `PUT` and `DELETE` from a link opened in the address bar. With a
// `value`, sets the flag to it; with none, puts the flag back to its default. Answers the values of every flag after
// the change, for the one who opened the link to see. 400 with what is allowed to a name the registry does not list or
// a value of the wrong kind.
export const getFlagsByNameSet = withValid(
    { param: flagParamsSchema, query: flagQuerySchema },
    async (context, { param, query }) => {
        // A GET that writes: no cache may answer in place of the write.
        context.header("Cache-Control", "no-store");
        if (query.value === undefined) {
            await resetFeatureFlag(param.name);
            return context.json(await readFlags());
        }
        const checked = parseFlagValue(param.name, query.value);
        if (!checked.success) {
            return context.json({ error: z.prettifyError(checked.error) }, 400);
        }
        await setFeatureFlag(param.name, checked.data);
        return context.json(await readFlags());
    },
);
