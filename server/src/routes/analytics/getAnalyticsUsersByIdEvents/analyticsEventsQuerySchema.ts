import { z } from "zod";

// The query of `GET /api/analytics/users/:id/events`, `?before=…`: the `next` of the page before, the id of a
// Firestore document, 20 letters and digits; none for the first page. The token is `requireAdminToken`'s.
export const analyticsEventsQuerySchema = z.object({
    before: z
        .string()
        .regex(/^[A-Za-z0-9]{20}$/)
        .optional(),
});
