import { trackEvent } from "~/lib/analytics/core/trackEvent/trackEvent";
import { trackQueryTyped } from "../trackQueryTyped";

vi.mock("~/lib/analytics/core/trackEvent/trackEvent", () => ({ trackEvent: vi.fn() }));

describe("trackQueryTyped", () => {
    it("tracks the typed query", () => {
        trackQueryTyped("dark");

        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("queryTyped", { query: "dark" });
    });
});
