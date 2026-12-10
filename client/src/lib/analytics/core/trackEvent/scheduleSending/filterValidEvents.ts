import { getAnalyticsConfig } from "../../config";
import type { TrackedEvent } from "../../TrackedEvent";

// The events the schema of the app takes, as it reads them; all of them when the app sets no schema. An event the
// schema refuses is dropped: a batch refused whole for it would be sent again and again.
export const filterValidEvents = (events: TrackedEvent[]): unknown[] => {
    const { eventSchema } = getAnalyticsConfig();
    if (!eventSchema) {
        return events;
    }
    return events.flatMap((event): unknown[] => {
        const parsed = eventSchema.safeParse(event);
        return parsed.success ? [parsed.data] : [];
    });
};
