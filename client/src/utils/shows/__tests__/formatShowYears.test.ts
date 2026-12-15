import { formatShowYears } from "../formatShowYears";

describe("formatShowYears", () => {
    it.each([
        { premiered: "2017-12-01", ended: "2020-06-27", years: "2017–2020" },
        { premiered: "2019-03-01", ended: "2019-11-20", years: "2019" },
        { premiered: "2022-02-18", ended: null, years: "2022–" },
        { premiered: null, ended: null, years: null },
    ])("gives $years for $premiered – $ended", ({ premiered, ended, years }) => {
        expect(formatShowYears({ premiered, ended })).toBe(years);
    });
});
