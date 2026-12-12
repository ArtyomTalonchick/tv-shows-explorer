import type { ActivityEvent } from "@tv-shows-explorer/shared";
import { groupHistory } from "../groupHistory";

const NOW = new Date(2026, 11, 8, 15, 0).getTime();
const MORNING = "11111111-8b4d-4e2a-9c7f-1a2b3c4d5e6f";
const AFTERNOON = "22222222-8b4d-4e2a-9c7f-1a2b3c4d5e6f";
const LATE = "33333333-8b4d-4e2a-9c7f-1a2b3c4d5e6f";

const ENVELOPE = { userId: "u1", flags: { showCard: "poster", signUp: true, announcement: null } } as const;

const at = (day: number, hours: number, minutes: number): number => new Date(2026, 11, day, hours, minutes).getTime();

const startedAt = (sessionId: string, time: number): ActivityEvent => ({
    ...ENVELOPE,
    name: "sessionStarted",
    payload: { device: "desktop", installed: false },
    at: time,
    sessionId,
});

const viewedAt = (sessionId: string, time: number, path: string): ActivityEvent => ({
    ...ENVELOPE,
    name: "contextChanged",
    payload: { path },
    at: time,
    sessionId,
});

describe("groupHistory", () => {
    it("groups the events newest first by day and by session", () => {
        const days = groupHistory(
            [
                viewedAt(AFTERNOON, at(8, 14, 31), "/sign-in"),
                startedAt(AFTERNOON, at(8, 14, 2)),
                viewedAt(MORNING, at(8, 9, 10), "/"),
                startedAt(MORNING, at(8, 9, 2)),
                startedAt(LATE, at(7, 21, 15)),
            ],
            NOW,
        );

        expect(days.map((day) => day.title)).toEqual(["Today · Tue 8 Dec", "Yesterday · Mon 7 Dec"]);
        expect(days[0]?.sessions.map((session) => session.time)).toEqual(["14:02 – 14:31", "09:02 – 09:10"]);
        expect(days[0]?.sessions[0]?.lines.map((line) => [line.time, line.text])).toEqual([
            ["14:31", "Opened the sign-in page"],
            ["14:02", "Started a session"],
        ]);
        expect(days[0]?.sessions[0]?.device).toBe("desktop");
        expect(days[0]?.sessions[0]?.place).toBe("Desktop · in the browser");
        expect(days[1]?.sessions[0]?.time).toBe("21:15");
    });

    it("puts a session that ran past midnight on the day of its first event", () => {
        const days = groupHistory([viewedAt(LATE, at(8, 0, 10), "/"), startedAt(LATE, at(7, 23, 50))], NOW);

        expect(days.map((day) => day.title)).toEqual(["Yesterday · Mon 7 Dec"]);
        expect(days[0]?.sessions[0]?.time).toBe("23:50 – 00:10");
    });

    it("says nothing of the device before the start of the session is loaded", () => {
        const [day] = groupHistory([viewedAt(MORNING, at(8, 9, 10), "/")], NOW);

        expect(day?.sessions[0]?.device).toBeNull();
        expect(day?.sessions[0]?.place).toBeNull();
    });

    it("has no days without events", () => {
        expect(groupHistory([], NOW)).toEqual([]);
    });
});
