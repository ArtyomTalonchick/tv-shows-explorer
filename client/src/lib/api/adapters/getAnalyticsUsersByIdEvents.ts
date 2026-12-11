import { analyticsEventsPageSchema, type AnalyticsEventsPage } from "@tv-shows-explorer/shared";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

type GetAnalyticsUsersByIdEventsParams = ApiOptions & {
    // A user's id, or `anonymous` for the guests.
    id: string;
    token: string;
};

// `GET /api/analytics/users/:id/events`: the first page of the events of a user, or of the guests, newest first. The
// admin token goes in `X-Admin-Token`. Rejects as `requestApi` does: a missing or wrong token gets a 403.
export const getAnalyticsUsersByIdEvents = async ({
    id,
    token,
    signal,
}: GetAnalyticsUsersByIdEventsParams): Promise<AnalyticsEventsPage> => {
    return await requestApi(`/analytics/users/${id}/events`, analyticsEventsPageSchema, {
        headers: { "X-Admin-Token": token },
        signal,
    });
};
