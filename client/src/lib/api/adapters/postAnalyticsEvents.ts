import type { AnalyticsBatch } from "@tv-shows-explorer/shared";
import { z } from "zod";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

type PostAnalyticsEventsParams = AnalyticsBatch & ApiOptions;

// `POST /api/analytics/events`: stores a batch of analytics events; the answer has no body. Needs no session. Rejects
// as `requestApi` does: a batch the server refuses gets a 400. Kept alive: a batch sent as the tab closes still
// reaches the server.
export const postAnalyticsEvents = async ({ events, signal }: PostAnalyticsEventsParams): Promise<void> => {
    const body: AnalyticsBatch = { events };

    await requestApi("/analytics/events", z.undefined(), { method: "POST", body, keepalive: true, signal });
};
