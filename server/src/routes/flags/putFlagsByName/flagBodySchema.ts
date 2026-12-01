import { z } from "zod";

// The body of `PUT /api/flags/:name`, `{ value }`: here only JSON with a `value` of any kind, or none. The schema of
// the flag the path names checks it after: a missing value is refused there, with the kind the flag takes («expected
// boolean»), rather than here with no word of what is allowed.
export const flagBodySchema = z.object({
    value: z.unknown().optional(),
});
