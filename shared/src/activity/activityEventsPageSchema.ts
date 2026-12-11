import { z } from "zod";
import { activityEventSchema } from "./activityEventSchema";

// The answer of `GET /api/activity/users/:id/events`: one page of the events of a user, or of the guests.
export const activityEventsPageSchema = z.object({
    // The events, the newest first.
    events: z.array(activityEventSchema),
    // The `before` of the next page, the earlier events; null when there are no more.
    next: z.string().nullable(),
});

export type ActivityEventsPage = z.infer<typeof activityEventsPageSchema>;
