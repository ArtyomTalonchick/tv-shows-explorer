import { formatLastActivity } from "../formatLastActivity";

// Tue 8 Dec 2026, 14:30, local time.
const NOW = new Date(2026, 11, 8, 14, 30).getTime();

describe("formatLastActivity", () => {
    it.each([
        [new Date(2026, 11, 8, 14, 29, 30), "just now"],
        [new Date(2026, 11, 8, 14, 25), "5 min ago"],
        [new Date(2026, 11, 8, 13, 31), "59 min ago"],
        [new Date(2026, 11, 8, 9, 5), "today, 09:05"],
        [new Date(2026, 11, 7, 21, 40), "yesterday, 21:40"],
        [new Date(2026, 11, 3, 10, 0), "3 Dec"],
        [new Date(2025, 10, 28, 10, 0), "28 Nov 2025"],
    ])("tells %s as %j", (lastAt, text) => {
        expect(formatLastActivity(lastAt.getTime(), NOW)).toBe(text);
    });
});
