import { renderHook } from "@testing-library/react";
import { closeDrawerInStore } from "~/App/_stores/favoritesDrawerStore";
import { useFeatureFlag } from "~/lib/featureFlags";
import { usePresenter } from "../usePresenter";

vi.mock("~/lib/featureFlags", () => ({ useFeatureFlag: vi.fn() }));

describe("SignUpLink usePresenter", () => {
    it("shows the link, which closes the drawer, while sign-up is open", () => {
        vi.mocked(useFeatureFlag).mockReturnValue(true);
        const { result } = renderHook(() => usePresenter());

        expect(useFeatureFlag).toHaveBeenCalledWith("signUp");
        expect(result.current).toEqual({ close: closeDrawerInStore });
    });

    it("shows nothing while sign-up is closed", () => {
        vi.mocked(useFeatureFlag).mockReturnValue(false);
        const { result } = renderHook(() => usePresenter());

        expect(result.current).toBeNull();
    });
});
