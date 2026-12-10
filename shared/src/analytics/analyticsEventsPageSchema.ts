import { z } from "zod";
import { analyticsEventSchema } from "./analyticsEventSchema";

// The answer of `GET /api/analytics/users/:id/events`: one page of the events of a user, or of the guests.
export const analyticsEventsPageSchema = z.object({
    // The events, the newest first.
    events: z.array(analyticsEventSchema),
    // The `before` of the next page, the earlier events; null when there are no more.
    next: z.string().nullable(),
});

export type AnalyticsEventsPage = z.infer<typeof analyticsEventsPageSchema>;
