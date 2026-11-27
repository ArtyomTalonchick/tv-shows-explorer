import { viewTransitionTypeSelector } from "../viewTransitionTypeSelector";

describe("viewTransitionTypeSelector", () => {
    it("selects the page while a view transition of the type runs", () => {
        expect(viewTransitionTypeSelector("screen-swap")).toBe("html:active-view-transition-type(screen-swap)");
    });
});
