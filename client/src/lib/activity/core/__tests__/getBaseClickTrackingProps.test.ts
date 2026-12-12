import { getBaseClickTrackingProps } from "../getBaseClickTrackingProps";
import { readTrackedClick } from "../listenToClicks/readTrackedClick";

describe("getBaseClickTrackingProps", () => {
    it("marks a control by its target", () => {
        expect(getBaseClickTrackingProps("heart")).toEqual({ "data-activity": "heart" });
    });

    it("puts each field of the data into an attribute of its own, in kebab case", () => {
        expect(getBaseClickTrackingProps("heart", { showId: "42", place: "list" })).toEqual({
            "data-activity": "heart",
            "data-activity-show-id": "42",
            "data-activity-place": "list",
        });
    });

    it("gives back the data under the same keys when the click is read", () => {
        const button = document.createElement("button");
        const attributes = getBaseClickTrackingProps("heart", { showId: "42", addsToList: "yes" });
        Object.entries(attributes).forEach(([name, value]) => button.setAttribute(name, value));

        expect(readTrackedClick(button)).toEqual({ target: "heart", data: { showId: "42", addsToList: "yes" } });
    });
});
