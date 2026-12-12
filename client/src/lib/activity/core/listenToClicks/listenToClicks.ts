import { trackEvent } from "../trackEvent/trackEvent";
import { clickListeningState } from "./clickListeningState";
import { readTrackedClick } from "./readTrackedClick";

// Reports a click on a marked control as `clicked`, with its target and data.
const reportClick = (event: MouseEvent): void => {
    const click = readTrackedClick(event.target);
    if (click === null) {
        return;
    }
    trackEvent("clicked", click);
};

// Reports every click on a marked control (`data-activity`), once set: a listener on `window` in the capture phase, so
// a control that stops the click still reports it. A second call sets no second listener. The schema of the app
// decides which targets are sent.
export const listenToClicks = (): void => {
    if (clickListeningState.listening) {
        return;
    }
    clickListeningState.listening = true;
    window.addEventListener("click", reportClick, { capture: true });
};
