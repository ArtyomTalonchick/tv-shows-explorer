import { withValid } from "~/tasks/validation/withValid";
import { activityEventsQuerySchema } from "./activityEventsQuerySchema";
import { activityUserParamsSchema } from "./activityUserParamsSchema";
import { listUserEvents } from "./_logic/_tasks/listUserEvents";

// `GET /api/activity/users/:id/events?before=…`: one page of the events of a user, or of the guests for `anonymous`
// (`ActivityEventsPage`). An id with no events answers an empty page. 400 to an id that is neither a UUID nor
// `anonymous`, and to a `before` that is no id of a document.
export const getActivityUsersByIdEvents = withValid(
    { param: activityUserParamsSchema, query: activityEventsQuerySchema },
    async (context, { param, query }) => {
        return context.json(await listUserEvents(param.id, query.before ?? null));
    },
);
