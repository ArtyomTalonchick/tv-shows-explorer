import { getClickTrackingProps } from "../getClickTrackingProps";

describe("getClickTrackingProps", () => {
    it("marks a control of the app by its target and data", () => {
        expect(getClickTrackingProps("favoritesOpener", { place: "hero" })).toEqual({
            "data-activity": "favoritesOpener",
            "data-activity-place": "hero",
        });
    });

    it("takes only a target of the registry", () => {
        // @ts-expect-error: a target the registry does not list
        getClickTrackingProps("somewhere");
    });
});
