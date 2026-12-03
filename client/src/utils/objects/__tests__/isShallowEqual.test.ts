import { isShallowEqual } from "../isShallowEqual";

describe("isShallowEqual", () => {
    it.each([
        { a: { x: 1, y: null }, b: { y: null, x: 1 }, equal: true },
        { a: {}, b: {}, equal: true },
        { a: { x: 1 }, b: { x: 2 }, equal: false },
        { a: { x: 1 }, b: { x: 1, y: 2 }, equal: false },
        { a: { x: 1, y: 2 }, b: { x: 1 }, equal: false },
        { a: { x: undefined }, b: { y: undefined }, equal: false },
        { a: { x: {} }, b: { x: {} }, equal: false },
    ])("compares $a and $b as $equal", ({ a, b, equal }) => {
        expect(isShallowEqual(a, b)).toBe(equal);
    });
});
