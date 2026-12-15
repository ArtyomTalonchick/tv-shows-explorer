import { getPerPage } from "../getPerPage";

describe("getPerPage", () => {
    it.each([
        { design: "poster", perPage: 3 },
        { design: "backdrop", perPage: 4 },
    ] as const)("holds $perPage shows a page with $design cards", ({ design, perPage }) => {
        expect(getPerPage(design)).toBe(perPage);
    });
});
