import type { AnalyticsEvent } from "@tv-shows-explorer/shared";
import { trackEvent } from "../../core/trackEvent/trackEvent";

type SearchOpened = Pick<Extract<AnalyticsEvent, { name: "searchOpened" }>, "name" | "payload">;

// Tracks that the search was opened: the start screen gave way to the results screen.
export const trackSearchOpened = (): void => {
    const { name, payload }: SearchOpened = { name: "searchOpened", payload: {} };
    trackEvent(name, payload);
};
