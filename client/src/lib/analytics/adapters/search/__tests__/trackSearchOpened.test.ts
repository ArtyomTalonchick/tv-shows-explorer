import { trackEvent } from "~/lib/analytics/core/trackEvent/trackEvent";
import { trackSearchOpened } from "../trackSearchOpened";

vi.mock("~/lib/analytics/core/trackEvent/trackEvent", () => ({ trackEvent: vi.fn() }));

describe("trackSearchOpened", () => {
    it("tracks that the search was opened", () => {
        trackSearchOpened();

        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("searchOpened", {});
    });
});
