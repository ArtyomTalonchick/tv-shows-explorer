import { z } from "zod";
import { activityEvents, type ActivityEventName } from "./activityEvents";

// What every event carries besides its name and payload: when it happened (ms since the epoch), the tab's session
// and the user — the signed-in user's id, or the id of the browser's guest — and whether it is a guest.
const envelopeShape = {
    at: z.int().positive(),
    sessionId: z.uuid(),
    userId: z.uuid(),
    guest: z.boolean(),
};

// The schema of one event of the registry, by its name.
type EventSchema<N extends ActivityEventName> = z.ZodObject<
    typeof envelopeShape & { name: z.ZodLiteral<N>; payload: (typeof activityEvents)[N] }
>;
type EventSchemas = { [N in ActivityEventName]: EventSchema<N> }[ActivityEventName];

// One event, built from the registry: its name chooses the schema of its payload. `Object.entries` loses the names of
// the keys, so the list gets its type back.
const options = Object.entries(activityEvents).map(([name, payload]) =>
    z.object({ ...envelopeShape, name: z.literal(name), payload }),
);
export const activityEventSchema = z.discriminatedUnion("name", options as [EventSchemas, ...EventSchemas[]]);

export type ActivityEvent = z.infer<typeof activityEventSchema>;

// The payload of an event of the registry, by its name.
export type ActivityPayload<N extends ActivityEventName> = Extract<ActivityEvent, { name: N }>["payload"];
