import { renderHook } from "@testing-library/react";
import { usePresenter } from "../usePresenter";

describe("ResultsError usePresenter", () => {
    it("marks Retry for tracking", () => {
        const { result } = renderHook(() => usePresenter());

        expect(result.current.retryTrackingProps).toEqual({ "data-activity": "searchRetry" });
    });
});
