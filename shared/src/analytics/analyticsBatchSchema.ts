import { z } from "zod";
import { analyticsEventSchema } from "./analyticsEventSchema";

// The most events one batch holds; the client sends no more at once.
export const MAX_ANALYTICS_BATCH = 100;

// The body of `POST /api/analytics/events`: the events a client sends at once, at least one and at most
// `MAX_ANALYTICS_BATCH`.
export const analyticsBatchSchema = z.object({
    events: z.array(analyticsEventSchema).min(1).max(MAX_ANALYTICS_BATCH),
});

export type AnalyticsBatch = z.infer<typeof analyticsBatchSchema>;
