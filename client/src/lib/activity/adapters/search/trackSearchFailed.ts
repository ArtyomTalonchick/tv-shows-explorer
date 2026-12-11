import type { ActivityEvent, FailureReason } from "@tv-shows-explorer/shared";
import { trackEvent } from "../../core/trackEvent/trackEvent";

type SearchFailed = Pick<Extract<ActivityEvent, { name: "searchFailed" }>, "name" | "payload">;

// Tracks a search that failed: the query and why it failed.
export const trackSearchFailed = (query: string, reason: FailureReason): void => {
    const { name, payload }: SearchFailed = { name: "searchFailed", payload: { query, reason } };
    trackEvent(name, payload);
};
