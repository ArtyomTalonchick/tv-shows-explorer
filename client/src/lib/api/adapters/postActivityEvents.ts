import type { ActivityBatch } from "@tv-shows-explorer/shared";
import { z } from "zod";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

type PostActivityEventsParams = ActivityBatch & ApiOptions;

// `POST /api/activity/events`: stores a batch of activity events; the answer has no body. Needs no session. Rejects
// as `requestApi` does: a batch the server refuses gets a 400. Kept alive: a batch sent as the tab closes still
// reaches the server.
export const postActivityEvents = async ({ events, signal }: PostActivityEventsParams): Promise<void> => {
    const body: ActivityBatch = { events };

    await requestApi("/activity/events", z.undefined(), { method: "POST", body, keepalive: true, signal });
};
