import type { ActivityEvent } from "@tv-shows-explorer/shared";

type SessionStarted = Extract<ActivityEvent, { name: "sessionStarted" }>;

type FormatSessionPlaceParams = {
    sessionId: string;
    // Null for a guest's session.
    userId: string | null;
    // The `sessionStarted` of the session, null until it is loaded.
    started: SessionStarted | null;
};

const DEVICE_NAMES = {
    desktop: "Desktop",
    phone: "Phone",
} satisfies Record<SessionStarted["payload"]["device"], string>;

// Who a guest is: the start of the id of their session, until the guests are told apart (#130).
const formatVisitor = (sessionId: string): string => `Visitor ${sessionId.slice(0, 4)}`;

// Where the app ran: the device, and whether installed.
const formatDevice = ({ payload }: SessionStarted): string => {
    const how = payload.installed ? "the installed app" : "in the browser";
    return `${DEVICE_NAMES[payload.device]} · ${how}`;
};

// Who and where, as the head of a session says it: «Visitor 9f3a · Phone · in the browser»,
// «Desktop · the installed app»; null when there is nothing to say yet.
export const formatSessionPlace = ({ sessionId, userId, started }: FormatSessionPlaceParams): string | null => {
    const visitor = userId === null ? formatVisitor(sessionId) : null;
    const device = started ? formatDevice(started) : null;
    const parts = [visitor, device].filter((part) => part !== null);

    if (parts.length === 0) {
        return null;
    }
    return parts.join(" · ");
};
