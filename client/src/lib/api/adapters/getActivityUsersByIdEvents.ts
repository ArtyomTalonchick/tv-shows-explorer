import { activityEventsPageSchema, type ActivityEventsPage } from "@tv-shows-explorer/shared";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

type GetActivityUsersByIdEventsParams = ApiOptions & {
    // The id of a user or of a guest.
    id: string;
    token: string;
    // The `next` of the page shown, for the events before it; null for the first page.
    before: string | null;
};

// `GET /api/activity/users/:id/events`: a page of the events of a user or of a guest, newest first, the first one or
// the one before an event. The admin token goes in `X-Admin-Token`. Rejects as `requestApi` does: a missing or wrong
// token gets a 403.
export const getActivityUsersByIdEvents = async ({
    id,
    token,
    before,
    signal,
}: GetActivityUsersByIdEventsParams): Promise<ActivityEventsPage> => {
    return await requestApi(`/activity/users/${id}/events`, activityEventsPageSchema, {
        query: { before },
        headers: { "X-Admin-Token": token },
        signal,
    });
};
