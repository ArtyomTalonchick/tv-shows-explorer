import { formatEventCount } from "../formatEventCount";

describe("formatEventCount", () => {
    it.each([
        [0, "0 events"],
        [1, "1 event"],
        [248, "248 events"],
        [1204, "1 204 events"],
    ])("writes %i", (count, expected) => {
        expect(formatEventCount(count)).toBe(expected);
    });
});
