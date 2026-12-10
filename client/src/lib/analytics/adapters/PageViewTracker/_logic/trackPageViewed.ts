import type { AnalyticsEvent } from "@tv-shows-explorer/shared";
import { trackEvent } from "../../../core/trackEvent/trackEvent";

type PageViewed = Pick<Extract<AnalyticsEvent, { name: "pageViewed" }>, "name" | "payload">;

// Tracks that a page was opened, by its address (`/sign-in`).
export const trackPageViewed = (path: string): void => {
    const { name, payload }: PageViewed = { name: "pageViewed", payload: { path } };
    trackEvent(name, payload);
};
