import { trackEvent } from "~/lib/activity/core/trackEvent/trackEvent";
import { trackSearchDone } from "../trackSearchDone";

vi.mock("~/lib/activity/core/trackEvent/trackEvent", () => ({ trackEvent: vi.fn() }));

describe("trackSearchDone", () => {
    it("tracks the query and the number of the shows found", () => {
        trackSearchDone("office", 12);

        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("searchDone", { query: "office", found: 12 });
    });
});
