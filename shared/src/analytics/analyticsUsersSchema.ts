import { z } from "zod";

// The number of events of a user or of the guests, and the time of the latest, in ms since the epoch.
const activitySchema = z.object({
    count: z.number().int().nonnegative(),
    lastAt: z.number(),
});

// The answer of `GET /api/analytics/users`: the guests as one group, null before any guest's event, and the users with
// an account, newest activity first — each with its email and the time its account was made, in ms since the epoch.
export const analyticsUsersSchema = z.object({
    anonymous: activitySchema.nullable(),
    users: z.array(
        activitySchema.extend({
            id: z.string(),
            email: z.string(),
            createdAt: z.number(),
        }),
    ),
});

export type AnalyticsUsers = z.infer<typeof analyticsUsersSchema>;
