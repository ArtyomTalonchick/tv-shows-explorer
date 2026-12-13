import type { TouchEvent } from "react";
import { trackEvent } from "~/lib/activity";
import { openResults } from "./openResults/openResults";

type UsePresenterResult = {
    // Focusing the field — a click, Tab — opens the results screen.
    onOpen: () => void;
    // A tap opens the results screen itself, once the keyboard is open, and leaves the field unfocused: the browser's
    // own focus would scroll a centred field above the keyboard.
    handleTouchEnd: (event: TouchEvent<HTMLInputElement>) => void;
};

export const usePresenter = (): UsePresenterResult => {
    // The field opens the results screen before the press ends, and leaves the page: the browser's own click lands
    // on the page around it, or never comes for a tap whose default is prevented. So the opening tracks the click: once,
    // as a tap that prevents its default does not focus the field.
    const handleOpen = (): void => {
        trackEvent("clicked", { target: "searchField" });
        void openResults({ openKeyboardFirst: false });
    };

    const handleTouchEnd = (event: TouchEvent<HTMLInputElement>): void => {
        event.preventDefault();
        trackEvent("clicked", { target: "searchField" });
        void openResults({ openKeyboardFirst: true });
    };

    return { onOpen: handleOpen, handleTouchEnd };
};
