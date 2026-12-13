import type { ActivityEvent } from "@tv-shows-explorer/shared";
import { formatSessionPlace } from "../formatSessionPlace";

const started = (
    device: "desktop" | "phone",
    installed: boolean,
): Extract<ActivityEvent, { name: "sessionStarted" }> => ({
    name: "sessionStarted",
    payload: { device, installed },
    at: 1000,
    sessionId: "9f3a6c1e-8b4d-4e2a-9c7f-1a2b3c4d5e6f",
    userId: "4d2f8a1c-7e3b-4c5d-9a6f-0b1c2d3e4f5a",
    guest: true,
});

describe("formatSessionPlace", () => {
    it.each([
        ["an installed desktop app", started("desktop", true), "Desktop · the installed app"],
        ["a phone browser", started("phone", false), "Phone · in the browser"],
        ["a session whose start is not loaded yet", null, null],
    ])("says where for %s", (_, start, expected) => {
        expect(formatSessionPlace(start)).toBe(expected);
    });
});
