import { z } from "zod";
import { activityEventSchema } from "./activityEventSchema";

// The most events one batch holds; the client sends no more at once.
export const MAX_ACTIVITY_BATCH = 100;

// The body of `POST /api/activity/events`: the events a client sends at once, at least one and at most
// `MAX_ACTIVITY_BATCH`.
export const activityBatchSchema = z.object({
    events: z.array(activityEventSchema).min(1).max(MAX_ACTIVITY_BATCH),
});

export type ActivityBatch = z.infer<typeof activityBatchSchema>;
