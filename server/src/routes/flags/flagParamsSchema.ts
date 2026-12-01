import { z } from "zod";
import { featureFlagsSchema } from "@tv-shows-explorer/shared";

// The path of one flag, `/api/flags/:name`: a name the registry lists. A wrong one is refused with the list of the
// names allowed.
export const flagParamsSchema = z.object({
    name: featureFlagsSchema.keyof(),
});
