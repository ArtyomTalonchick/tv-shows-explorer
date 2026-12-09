import { z } from "zod";
import { featureFlagsSchema } from "../featureFlags";
import { analyticsEvents, type AnalyticsEventName } from "./analyticsEvents";

// What every event carries besides its name and payload: when it happened (ms since the epoch), the tab's session,
// the user (`null` for a guest) and the value of every feature flag at that moment.
const envelopeShape = {
    at: z.int().positive(),
    sessionId: z.uuid(),
    userId: z.string().nullable(),
    flags: featureFlagsSchema,
};

// The schema of one event of the registry, by its name.
type EventSchema<N extends AnalyticsEventName> = z.ZodObject<
    typeof envelopeShape & { name: z.ZodLiteral<N>; payload: (typeof analyticsEvents)[N] }
>;
type EventSchemas = { [N in AnalyticsEventName]: EventSchema<N> }[AnalyticsEventName];

// One event, built from the registry: its name chooses the schema of its payload. `Object.entries` loses the names of
// the keys, so the list gets its type back.
const options = Object.entries(analyticsEvents).map(([name, payload]) =>
    z.object({ ...envelopeShape, name: z.literal(name), payload }),
);
export const analyticsEventSchema = z.discriminatedUnion("name", options as [EventSchemas, ...EventSchemas[]]);

export type AnalyticsEvent = z.infer<typeof analyticsEventSchema>;
