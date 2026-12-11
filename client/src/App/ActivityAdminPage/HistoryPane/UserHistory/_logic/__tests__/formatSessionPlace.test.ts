import type { ActivityEvent } from "@tv-shows-explorer/shared";
import { formatSessionPlace } from "../formatSessionPlace";

const SESSION_ID = "9f3a6c1e-8b4d-4e2a-9c7f-1a2b3c4d5e6f";

const started = (
    device: "desktop" | "phone",
    installed: boolean,
): Extract<ActivityEvent, { name: "sessionStarted" }> => ({
    name: "sessionStarted",
    payload: { device, installed },
    at: 1000,
    sessionId: SESSION_ID,
    userId: null,
    flags: { showCard: "poster", signUp: true, announcement: null },
});

describe("formatSessionPlace", () => {
    it.each([
        ["a user on an installed desktop app", "u1", started("desktop", true), "Desktop · the installed app"],
        ["a guest on a phone browser", null, started("phone", false), "Visitor 9f3a · Phone · in the browser"],
        ["a guest whose start is not loaded yet", null, null, "Visitor 9f3a"],
        ["a user whose start is not loaded yet", "u1", null, null],
    ])("says who and where for %s", (_, userId, start, expected) => {
        expect(formatSessionPlace({ sessionId: SESSION_ID, userId, started: start })).toBe(expected);
    });
});
