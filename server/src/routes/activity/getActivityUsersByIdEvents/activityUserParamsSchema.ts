import { z } from "zod";

// The path of `GET /api/activity/users/:id/events`: the id of a user or of a guest, a UUID as every id of the server.
export const activityUserParamsSchema = z.object({
    id: z.uuid(),
});
