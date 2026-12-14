import { renderHook, waitFor } from "@testing-library/react";
import { trackEvent } from "~/lib/activity";
import { showToast } from "~/ui-kit/toast/showToast";
import { loadFavorites } from "~/tasks/favorites/loadFavorites";
import { useLoadFavoritesOnStart } from "../useLoadFavoritesOnStart";

vi.mock("~/lib/activity", () => ({ trackEvent: vi.fn() }));
vi.mock("~/ui-kit/toast/showToast", () => ({ showToast: vi.fn() }));
vi.mock("~/tasks/favorites/loadFavorites", () => ({ loadFavorites: vi.fn() }));

describe("useLoadFavoritesOnStart", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("reports nothing when the favourites load", async () => {
        vi.mocked(loadFavorites).mockResolvedValue();
        renderHook(() => useLoadFavoritesOnStart());

        await waitFor(() => expect(loadFavorites).toHaveBeenCalledOnce());
        expect(showToast).not.toHaveBeenCalled();
        expect(trackEvent).not.toHaveBeenCalled();
    });

    it("shows the toast with Retry and reports the error once", async () => {
        vi.mocked(loadFavorites).mockRejectedValue(new Error("offline"));
        renderHook(() => useLoadFavoritesOnStart());

        await waitFor(() => expect(showToast).toHaveBeenCalledOnce());
        expect(vi.mocked(showToast).mock.lastCall?.[0]).toMatchObject({
            text: "Couldn’t load your favourites",
            action: { label: "Retry" },
        });
        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("errorShown", { error: "favoritesNotLoaded" });
    });

    it("reports nothing for a load cut short by the unmount", async () => {
        vi.mocked(loadFavorites).mockImplementation(
            (signal) =>
                new Promise((_, reject) => signal?.addEventListener("abort", () => reject(new Error("aborted")))),
        );
        const { unmount } = renderHook(() => useLoadFavoritesOnStart());
        unmount();

        await waitFor(() => expect(loadFavorites).toHaveBeenCalledOnce());
        expect(trackEvent).not.toHaveBeenCalled();
    });
});
