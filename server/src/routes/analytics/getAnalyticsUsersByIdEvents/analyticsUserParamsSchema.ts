import { z } from "zod";
import { ANONYMOUS } from "~/routes/analytics/constants";

// The path of `GET /api/analytics/users/:id/events`: a user's id, a UUID as every id of the server, or `anonymous` for
// the guests.
export const analyticsUserParamsSchema = z.object({
    id: z.union([z.uuid(), z.literal(ANONYMOUS)]),
});
