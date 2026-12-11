import { trackEvent } from "~/lib/activity/core/trackEvent/trackEvent";
import { trackSearchFailed } from "../trackSearchFailed";

vi.mock("~/lib/activity/core/trackEvent/trackEvent", () => ({ trackEvent: vi.fn() }));

describe("trackSearchFailed", () => {
    it("tracks the query and why the search failed", () => {
        trackSearchFailed("dark", "tvmaze");

        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("searchFailed", { query: "dark", reason: "tvmaze" });
    });
});
