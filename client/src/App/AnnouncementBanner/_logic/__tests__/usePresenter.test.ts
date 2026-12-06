import { renderHook } from "@testing-library/react";
import { useFeatureFlag } from "~/lib/featureFlags";
import { usePresenter } from "../usePresenter";

vi.mock("~/lib/featureFlags", () => ({ useFeatureFlag: vi.fn() }));

describe("AnnouncementBanner usePresenter", () => {
    it("gives the text of the announcement flag", () => {
        vi.mocked(useFeatureFlag).mockReturnValue("Maintenance on Sunday");
        const { result } = renderHook(() => usePresenter());

        expect(useFeatureFlag).toHaveBeenCalledWith("announcement");
        expect(result.current).toBe("Maintenance on Sunday");
    });

    it("gives none while the flag has no text", () => {
        vi.mocked(useFeatureFlag).mockReturnValue(null);
        const { result } = renderHook(() => usePresenter());

        expect(result.current).toBeNull();
    });
});
