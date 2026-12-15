import { getPageRange } from "../getPageRange";

describe("getPageRange", () => {
    it("gives the items of a full page", () => {
        expect(getPageRange(2, 3, 8)).toEqual({ first: 4, last: 6, total: 8 });
    });

    it("ends the last page at the last item", () => {
        expect(getPageRange(3, 3, 8)).toEqual({ first: 7, last: 8, total: 8 });
    });
});
