import type { ActivityEvent } from "@tv-shows-explorer/shared";

type SessionStarted = Extract<ActivityEvent, { name: "sessionStarted" }>;

const DEVICE_NAMES = {
    desktop: "Desktop",
    phone: "Phone",
} satisfies Record<SessionStarted["payload"]["device"], string>;

// Where the app ran, as the head of a session says it: «Phone · in the browser», «Desktop · the installed app»; null
// until the `sessionStarted` of the session is loaded.
export const formatSessionPlace = (started: SessionStarted | null): string | null => {
    if (started === null) {
        return null;
    }
    const how = started.payload.installed ? "the installed app" : "in the browser";
    return `${DEVICE_NAMES[started.payload.device]} · ${how}`;
};
