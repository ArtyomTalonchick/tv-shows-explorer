import { trackEvent } from "../trackEvent/trackEvent";
import { tabHiddenState } from "./tabHiddenState";

// A tab hidden for longer than this and shown again is the user coming back; a shorter look away is not.
const AWAY_MS = 60_000;

// Remembers when the tab was hidden, and reports `cameBack` with the time away when it is shown again after more
// than a minute.
const reportReturn = (): void => {
    if (document.visibilityState === "hidden") {
        tabHiddenState.since = Date.now();
        return;
    }
    const { since } = tabHiddenState;
    tabHiddenState.since = null;
    if (since === null) {
        return;
    }
    const away = Date.now() - since;
    if (away > AWAY_MS) {
        trackEvent("cameBack", { away });
    }
};

// Reports the user coming back to the tab, once set: the tab hidden and shown again after more than a minute. A second
// call sets no second listener.
export const listenToReturns = (): void => {
    if (tabHiddenState.listening) {
        return;
    }
    tabHiddenState.listening = true;
    document.addEventListener("visibilitychange", reportReturn);
};
