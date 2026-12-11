import { ANONYMOUS_ID } from "@tv-shows-explorer/shared";
import { z } from "zod";

// The path of `GET /api/activity/users/:id/events`: a user's id, a UUID as every id of the server, or `anonymous` for
// the guests.
export const activityUserParamsSchema = z.object({
    id: z.union([z.uuid(), z.literal(ANONYMOUS_ID)]),
});
