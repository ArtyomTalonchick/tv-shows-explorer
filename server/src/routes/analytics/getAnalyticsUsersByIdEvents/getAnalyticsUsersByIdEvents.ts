import { withValid } from "~/tasks/validation/withValid";
import { analyticsEventsQuerySchema } from "./analyticsEventsQuerySchema";
import { analyticsUserParamsSchema } from "./analyticsUserParamsSchema";
import { listUserEvents } from "./_logic/_tasks/listUserEvents";

// `GET /api/analytics/users/:id/events?before=…`: one page of the events of a user, or of the guests for `anonymous`
// (`AnalyticsEventsPage`). An id with no events answers an empty page. 400 to an id that is neither a UUID nor
// `anonymous`, and to a `before` that is no id of a document.
export const getAnalyticsUsersByIdEvents = withValid(
    { param: analyticsUserParamsSchema, query: analyticsEventsQuerySchema },
    async (context, { param, query }) => {
        return context.json(await listUserEvents(param.id, query.before ?? null));
    },
);
