import { formatFlagDefault } from "../formatFlagDefault";

describe("formatFlagDefault", () => {
    it.each([
        [true, "on"],
        [false, "off"],
        [null, "none"],
        ["poster", "poster"],
    ])("writes %s as %s", (value, text) => {
        expect(formatFlagDefault(value)).toBe(text);
    });
});
