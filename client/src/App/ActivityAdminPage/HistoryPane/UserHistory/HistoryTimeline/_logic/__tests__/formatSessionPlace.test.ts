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
    userId: "4d2f8a1c-7e3b-4c5d-9a6f-0b1c2d3e4f5a",
    guest: true,
});

describe("formatSessionPlace", () => {
    it.each([
        ["a user on an installed desktop app", false, started("desktop", true), "Desktop · the installed app"],
        ["a guest on a phone browser", true, started("phone", false), "Visitor 9f3a · Phone · in the browser"],
        ["a guest whose start is not loaded yet", true, null, "Visitor 9f3a"],
        ["a user whose start is not loaded yet", false, null, null],
    ])("says who and where for %s", (_, guest, start, expected) => {
        expect(formatSessionPlace({ sessionId: SESSION_ID, guest, started: start })).toBe(expected);
    });
});
