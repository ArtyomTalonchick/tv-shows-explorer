import { trackEvent } from "~/lib/activity/core/trackEvent/trackEvent";
import { listenToReturns } from "../listenToReturns";
import { tabHiddenState } from "../tabHiddenState";

vi.mock("~/lib/activity/core/trackEvent/trackEvent", () => ({ trackEvent: vi.fn() }));

const setVisibility = (state: DocumentVisibilityState): void => {
    Object.defineProperty(document, "visibilityState", { configurable: true, get: () => state });
    document.dispatchEvent(new Event("visibilitychange"));
};

// Hides the tab, lets the time pass and shows it again.
const lookAway = (ms: number): void => {
    setVisibility("hidden");
    vi.advanceTimersByTime(ms);
    setVisibility("visible");
};

describe("listenToReturns", () => {
    beforeAll(() => {
        listenToReturns();
        listenToReturns();
    });

    beforeEach(() => {
        vi.useFakeTimers();
        tabHiddenState.since = null;
        vi.mocked(trackEvent).mockClear();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("reports the user coming back after more than a minute, once, with the time away", () => {
        lookAway(120_000);

        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("cameBack", { away: 120_000 });
    });

    it.each([30_000, 60_000])("reports nothing after %i ms away", (ms) => {
        lookAway(ms);

        expect(trackEvent).not.toHaveBeenCalled();
    });

    it("reports nothing when the tab is shown with no hiding before", () => {
        setVisibility("visible");

        expect(trackEvent).not.toHaveBeenCalled();
    });
});
