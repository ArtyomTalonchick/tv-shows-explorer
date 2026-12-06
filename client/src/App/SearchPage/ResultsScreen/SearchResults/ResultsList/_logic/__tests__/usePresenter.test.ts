import { renderHook } from "@testing-library/react";
import { useFeatureFlag } from "~/lib/featureFlags";
import { withViewTransition } from "~/lib/viewTransition";
import { RESULTS_CHANGE_TRANSITION } from "~/App/SearchPage/constants";
import { reloadFirstPage } from "../_tasks/reloadFirstPage";
import { usePresenter } from "../usePresenter";

vi.mock("../_tasks/reloadFirstPage", () => ({ reloadFirstPage: vi.fn(async () => {}) }));
vi.mock("~/lib/featureFlags", () => ({ useFeatureFlag: vi.fn() }));
vi.mock("~/lib/viewTransition", () => ({ withViewTransition: vi.fn(() => present) }));

// What `withViewTransition` gives back for the results change.
const present = async (): Promise<void> => {};

describe("ResultsList usePresenter", () => {
    beforeEach(() => {
        vi.mocked(reloadFirstPage).mockClear();
        vi.mocked(useFeatureFlag).mockReturnValue("poster");
    });

    it("asks nothing when the results are shown", () => {
        renderHook(() => usePresenter());

        expect(reloadFirstPage).not.toHaveBeenCalled();
    });

    it("asks page 1 again, in a view transition, when the design of the cards changes", () => {
        const { rerender } = renderHook(() => usePresenter());

        vi.mocked(useFeatureFlag).mockReturnValue("backdrop");
        rerender();
        rerender();

        expect(withViewTransition).toHaveBeenCalledWith(RESULTS_CHANGE_TRANSITION);
        expect(reloadFirstPage).toHaveBeenCalledExactlyOnceWith(present);
    });
});
