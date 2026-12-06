import { formatRating } from "../formatRating";

describe("formatRating", () => {
    it.each([
        { rating: 8.2, label: "★ 8.2" },
        { rating: 8, label: "★ 8.0" },
        { rating: null, label: null },
    ])("gives $label for $rating", ({ rating, label }) => {
        expect(formatRating(rating)).toBe(label);
    });
});
