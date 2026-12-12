import { activityEventsPageSchema, type ActivityEventsPage } from "@tv-shows-explorer/shared";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

type GetActivityUsersByIdEventsParams = ApiOptions & {
    // The id of a user or of a guest.
    id: string;
    token: string;
};

// `GET /api/activity/users/:id/events`: the first page of the events of a user or of a guest, newest first. The
// admin token goes in `X-Admin-Token`. Rejects as `requestApi` does: a missing or wrong token gets a 403.
export const getActivityUsersByIdEvents = async ({
    id,
    token,
    signal,
}: GetActivityUsersByIdEventsParams): Promise<ActivityEventsPage> => {
    return await requestApi(`/activity/users/${id}/events`, activityEventsPageSchema, {
        headers: { "X-Admin-Token": token },
        signal,
    });
};
