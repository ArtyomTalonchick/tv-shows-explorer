import type { AnalyticsEvent } from "@tv-shows-explorer/shared";
import { trackEvent } from "../../core/trackEvent/trackEvent";

type QueryTyped = Pick<Extract<AnalyticsEvent, { name: "queryTyped" }>, "name" | "payload">;

// Tracks the query the user typed, as it is searched for once typing has stopped.
export const trackQueryTyped = (query: string): void => {
    const { name, payload }: QueryTyped = { name: "queryTyped", payload: { query } };
    trackEvent(name, payload);
};
