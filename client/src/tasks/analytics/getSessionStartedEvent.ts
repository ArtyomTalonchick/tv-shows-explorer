import type { AnalyticsEvent } from "@tv-shows-explorer/shared";
import { getIsInstalled, getIsTouchScreen } from "~/lib/device";

type SessionStarted = Pick<Extract<AnalyticsEvent, { name: "sessionStarted" }>, "name" | "payload">;

// The event that starts a tab's session: the kind of device — a touch screen counts as a phone, a tablet's too — and
// whether the app runs installed.
export const getSessionStartedEvent = (): SessionStarted => {
    return {
        name: "sessionStarted",
        payload: { device: getIsTouchScreen() ? "phone" : "desktop", installed: getIsInstalled() },
    };
};
