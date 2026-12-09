import { z } from "zod";
import { analyticsEventSchema } from "./analyticsEventSchema";

// The body of `POST /api/analytics/events`: the events a client sends at once, at least one and at most 100.
export const analyticsBatchSchema = z.object({
    events: z.array(analyticsEventSchema).min(1).max(100),
});

export type AnalyticsBatch = z.infer<typeof analyticsBatchSchema>;
