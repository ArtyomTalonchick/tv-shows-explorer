import { flushSync } from "react-dom";
import { trackSearchOpened } from "~/lib/analytics";
import { waitForKeyboard } from "~/lib/keyboard";
import { withViewTransition } from "~/lib/viewTransition";
import { endSwapInStore, startSwapInStore } from "~/App/SearchPage/_stores/screenStore";
import { FOCUS_KEEPER_ID, SCREEN_SWAP_TRANSITION } from "~/App/SearchPage/constants";
import { redrawCaret } from "./redrawCaret";

type OpenResultsOptions = {
    // Waits for the on-screen keyboard before the swap: the focus keeper holds the focus until the keyboard is open.
    openKeyboardFirst: boolean;
};

// The keyboard of iOS takes about 80 ms to open; one that does not come does not hold the swap any longer.
const KEYBOARD_TIMEOUT = 600;

// Swaps the start hero for the results screen, animated. The caret of the results field is hidden while the screens
// swap, as iOS would draw it flying over the animation. The opening is tracked as it starts.
export const openResults = async ({ openKeyboardFirst }: OpenResultsOptions): Promise<void> => {
    trackSearchOpened();
    if (openKeyboardFirst) {
        // iOS opens the keyboard a moment after the tap, and only if the field focused in the tap still has the
        // focus then. The keeper takes it inside the tap and keeps it until the keyboard is open; the results field
        // then takes the focus from it, which leaves the keyboard open.
        document.getElementById(FOCUS_KEEPER_ID)?.focus({ preventScroll: true });
        await waitForKeyboard(KEYBOARD_TIMEOUT);
    }

    await withViewTransition(SCREEN_SWAP_TRANSITION)(() => {
        startSwapInStore();
    });
    // The caret gets its colour back before it is redrawn, not on the next render.
    flushSync(endSwapInStore);
    // The field of the results screen took the focus during the animation.
    redrawCaret();
};
