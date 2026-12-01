import { z } from "zod";

// The query of `GET /api/flags/:name/set`, `?value=…`: here only a text, or none for a reset. The schema of the flag
// the path names reads the text after, as a text or as JSON. The token of the query is `requireFlagsToken`'s.
export const flagQuerySchema = z.object({
    value: z.string().optional(),
});
