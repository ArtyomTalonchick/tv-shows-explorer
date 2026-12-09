import { analyticsBatchSchema } from "@tv-shows-explorer/shared";
import { bodyLimit } from "hono/body-limit";
import { withValid } from "~/tasks/validation/withValid";
import { recordEvents } from "./_logic/_tasks/recordEvents";

// The largest body a batch may take: 100 events of a few hundred bytes each fit well inside it.
const MAX_BATCH_BYTES = 64 * 1024;

// `POST /api/analytics/events` with an `AnalyticsBatch`: stores the events and answers 204 with no body. 413 to a
// body over `MAX_BATCH_BYTES`, 400 when it is not JSON of an `analyticsBatchSchema` — one wrong event refuses the
// whole batch, and nothing is stored. Needs no token and no session: a guest reports too.
export const postAnalyticsEvents = [
    bodyLimit({
        maxSize: MAX_BATCH_BYTES,
        onError: (context) => context.json({ error: "The batch is too large" }, 413),
    }),
    ...withValid({ json: analyticsBatchSchema }, async (context, { json }) => {
        await recordEvents(json.events);
        return context.body(null, 204);
    }),
] as const;
