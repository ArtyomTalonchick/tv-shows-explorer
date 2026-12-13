import { trackEvent as trackAnyEvent } from "~/lib/activity/core/trackEvent/trackEvent";
import { trackEvent } from "../trackEvent";

vi.mock("~/lib/activity/core/trackEvent/trackEvent", () => ({ trackEvent: vi.fn() }));

describe("trackEvent", () => {
    it("tracks the event of the registry by the core", () => {
        trackEvent("clicked", { target: "searchField" });

        expect(trackAnyEvent).toHaveBeenCalledExactlyOnceWith("clicked", { target: "searchField" });
    });
});
