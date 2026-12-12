import { z } from "zod";

// The number of events of a user or of a guest, and the time of the latest, in ms since the epoch.
const activitySchema = z.object({
    count: z.number().int().nonnegative(),
    lastAt: z.number(),
});

// The answer of `GET /api/activity/users`: the guests, each by the id its browser keeps, and the users with an
// account, each with its email and the time its account was made, in ms since the epoch; both newest activity first.
export const activityUsersSchema = z.object({
    guests: z.array(activitySchema.extend({ id: z.string() })),
    users: z.array(
        activitySchema.extend({
            id: z.string(),
            email: z.string(),
            createdAt: z.number(),
        }),
    ),
});

export type ActivityUsers = z.infer<typeof activityUsersSchema>;
