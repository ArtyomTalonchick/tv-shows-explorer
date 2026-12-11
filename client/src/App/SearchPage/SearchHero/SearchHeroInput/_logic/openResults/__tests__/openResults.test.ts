import { trackSearchOpened } from "~/lib/analytics";
import { waitForKeyboard } from "~/lib/keyboard";
import { withViewTransition } from "~/lib/viewTransition";
import { FOCUS_KEEPER_ID, SCREEN_SWAP_TRANSITION } from "~/App/SearchPage/constants";
import { getIsStart, getIsSwapping } from "~/App/SearchPage/_stores/screenStore";
import { screenStore } from "~/App/SearchPage/_stores/screenStore/screenStore";
import { redrawCaret } from "../redrawCaret";
import { openResults } from "../openResults";

vi.mock("~/lib/viewTransition", () => ({
    withViewTransition: vi.fn(() => async (update: () => void) => update()),
}));
vi.mock("../redrawCaret", () => ({ redrawCaret: vi.fn() }));
vi.mock("~/lib/keyboard", () => ({ waitForKeyboard: vi.fn(async () => {}) }));
vi.mock("~/lib/analytics", () => ({ trackSearchOpened: vi.fn() }));

// The invisible field the tap focuses, as `FocusKeeper` renders it.
const addKeeper = (): HTMLInputElement => {
    const keeper = document.createElement("input");
    keeper.id = FOCUS_KEEPER_ID;
    document.body.append(keeper);
    return keeper;
};

describe("openResults", () => {
    beforeEach(() => {
        screenStore.setState({ isStart: true, isSwapping: false });
        vi.mocked(withViewTransition).mockClear();
        vi.mocked(redrawCaret).mockClear();
        vi.mocked(waitForKeyboard).mockClear();
        vi.mocked(trackSearchOpened).mockClear();
    });

    it("opens the results screen with a transition, then shows and redraws the caret", async () => {
        await openResults({ openKeyboardFirst: false });

        expect(withViewTransition).toHaveBeenCalledExactlyOnceWith(SCREEN_SWAP_TRANSITION);
        expect(screenStore.getState()).toMatchObject({ isStart: false, isSwapping: false });
        expect(redrawCaret).toHaveBeenCalledTimes(1);
    });

    it.each([true, false])("tracks the opening once, keyboard first: %s", async (openKeyboardFirst) => {
        await openResults({ openKeyboardFirst });

        expect(trackSearchOpened).toHaveBeenCalledTimes(1);
    });

    it("hides the caret while the screens swap", async () => {
        vi.mocked(withViewTransition).mockImplementationOnce(() => async (update: () => void) => {
            update();
            expect(getIsSwapping()).toBe(true);
        });

        await openResults({ openKeyboardFirst: false });

        expect(getIsSwapping()).toBe(false);
    });

    it("on a tap, focuses the keeper and swaps the screens only once the keyboard is open", async () => {
        const keeper = addKeeper();
        vi.mocked(waitForKeyboard).mockImplementationOnce(async () => {
            expect(document.activeElement).toBe(keeper);
            expect(withViewTransition).not.toHaveBeenCalled();
        });

        await openResults({ openKeyboardFirst: true });

        expect(waitForKeyboard).toHaveBeenCalledTimes(1);
        expect(withViewTransition).toHaveBeenCalledTimes(1);
        expect(getIsStart()).toBe(false);
        keeper.remove();
    });

    it("on a click or Tab, swaps the screens at once, without the keeper", async () => {
        const keeper = addKeeper();

        await openResults({ openKeyboardFirst: false });

        expect(waitForKeyboard).not.toHaveBeenCalled();
        expect(keeper).not.toHaveFocus();
        expect(withViewTransition).toHaveBeenCalledTimes(1);
        keeper.remove();
    });
});
