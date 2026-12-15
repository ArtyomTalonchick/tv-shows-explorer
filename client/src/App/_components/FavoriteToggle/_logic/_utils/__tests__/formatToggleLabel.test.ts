import { formatToggleLabel } from "../formatToggleLabel";

describe("formatToggleLabel", () => {
    it.each([
        { isSaved: true, place: "card", label: "Remove Dark from favourites" },
        { isSaved: true, place: "list", label: "Remove Dark from favourites" },
        { isSaved: false, place: "card", label: "Add Dark to favourites" },
        { isSaved: false, place: "list", label: "Put Dark back in favourites" },
    ] as const)("says what a press does: $label", ({ isSaved, place, label }) => {
        expect(formatToggleLabel({ name: "Dark", isSaved, place })).toBe(label);
    });
});
