import { act, renderHook } from "@testing-library/react";
import { withViewTransition } from "~/lib/screen/withViewTransition";
import { useScreenStore } from "~/App/SearchPage/_stores/useScreenStore";
import { SCREEN_SWAP_TRANSITION } from "~/App/SearchPage/constants";
import { getSearchValue } from "~/stores/searchStore";
import { searchStore } from "~/stores/searchStore/searchStore";
import { usePresenter } from "../usePresenter";

vi.mock("~/lib/screen/withViewTransition", () => ({
    withViewTransition: vi.fn(() => async (update: () => void) => update()),
}));

describe("SearchBar usePresenter", () => {
    it("goes back to the hero with a transition, clearing the search inside it", async () => {
        useScreenStore.setState({ isStart: false });
        searchStore.setState({ value: "dark" });
        vi.mocked(withViewTransition).mockImplementationOnce(() => async (update) => {
            expect(useScreenStore.getState().isStart).toBe(false);
            update();
        });
        const { result } = renderHook(() => usePresenter());

        await act(async () => result.current.onHome());

        expect(withViewTransition).toHaveBeenCalledExactlyOnceWith(SCREEN_SWAP_TRANSITION);
        expect(getSearchValue()).toBe("");
        expect(useScreenStore.getState().isStart).toBe(true);
    });
});
