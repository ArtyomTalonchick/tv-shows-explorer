import { withValid } from "~/tasks/validation/withValid";
import { resetFeatureFlag } from "~/tasks/flags/resetFeatureFlag";
import { flagParamsSchema } from "../flagParamsSchema";

// `DELETE /api/flags/:name`: puts one flag back to its default and answers 204 with no body; a flag never set changes
// nothing and is not an error. 400 with the names allowed to a name the registry does not list.
export const deleteFlagsByName = withValid({ param: flagParamsSchema }, async (context, { param }) => {
    await resetFeatureFlag(param.name);
    return context.body(null, 204);
});
