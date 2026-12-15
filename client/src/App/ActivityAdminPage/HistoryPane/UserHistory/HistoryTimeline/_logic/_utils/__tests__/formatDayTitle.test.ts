import { formatDayTitle } from "../formatDayTitle";

const NOW = new Date(2026, 11, 8, 14, 30).getTime();

describe("formatDayTitle", () => {
    it.each([
        ["today", new Date(2026, 11, 8, 0, 5), "Today · Tue 8 Dec"],
        ["yesterday", new Date(2026, 11, 7, 23, 50), "Yesterday · Mon 7 Dec"],
        ["an earlier day", new Date(2026, 10, 28, 18, 40), "Sat 28 Nov"],
    ])("titles %s", (_, day, expected) => {
        expect(formatDayTitle(day.getTime(), NOW)).toBe(expected);
    });

    it("titles yesterday across the turn of a month", () => {
        expect(formatDayTitle(new Date(2026, 10, 30, 12, 0).getTime(), new Date(2026, 11, 1, 9, 0).getTime())).toBe(
            "Yesterday · Mon 30 Nov",
        );
    });
});
