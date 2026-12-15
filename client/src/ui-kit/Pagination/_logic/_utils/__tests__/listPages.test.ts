import { listPages } from "../listPages";

describe("listPages", () => {
    it("lists every page from 1 and marks the current one", () => {
        expect(listPages(3, 2)).toEqual([
            { number: 1, isCurrent: false },
            { number: 2, isCurrent: true },
            { number: 3, isCurrent: false },
        ]);
    });
});
