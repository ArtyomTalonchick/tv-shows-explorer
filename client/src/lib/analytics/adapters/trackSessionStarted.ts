import type { AnalyticsEvent } from "@tv-shows-explorer/shared";
import { getIsInstalled, getIsTouchScreen } from "~/lib/device";
import { trackEvent } from "../core/trackEvent/trackEvent";

type SessionStarted = Pick<Extract<AnalyticsEvent, { name: "sessionStarted" }>, "name" | "payload">;

// Tracks that a tab opened the app: the kind of device — a touch screen counts as a phone, a tablet's too — and
// whether the app runs installed.
export const trackSessionStarted = (): void => {
    const { name, payload }: SessionStarted = {
        name: "sessionStarted",
        payload: { device: getIsTouchScreen() ? "phone" : "desktop", installed: getIsInstalled() },
    };
    trackEvent(name, payload);
};
