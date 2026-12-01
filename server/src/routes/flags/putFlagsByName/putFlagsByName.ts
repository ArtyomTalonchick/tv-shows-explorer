import { z } from "zod";
import { featureFlags } from "@tv-shows-explorer/shared";
import { withValid } from "~/lib/validation/withValid";
import { flagParamsSchema } from "../flagParamsSchema";
import { setFeatureFlag } from "./_logic/_tasks/setFeatureFlag";
import { flagBodySchema } from "./_logic/flagBodySchema";

// `PUT /api/flags/:name` with `{ value }`: sets the value of one flag and answers 204 with no body. The value is
// checked by the schema of that flag, with no default, so a missing value is refused rather than read as a reset:
// that is `DELETE`. 400 with what is allowed to a name the registry does not list or a value of the wrong kind.
export const putFlagsByName = withValid(
    { param: flagParamsSchema, json: flagBodySchema },
    async (context, { param, json }) => {
        const checked = z.object({ value: featureFlags[param.name].schema.unwrap() }).safeParse(json);
        if (!checked.success) {
            return context.json({ error: z.prettifyError(checked.error) }, 400);
        }
        await setFeatureFlag(param.name, checked.data.value);
        return context.body(null, 204);
    },
);
