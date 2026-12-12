import { getActivityConfig } from "./config";
import { getUnsentContextChange, setCurrentContext, setSentContext, type ActivityContext } from "./context";
import { trackEvent } from "./trackEvent/trackEvent";

// Sets the context of the events — the page and the flags — and tracks what it changed, as the event the app names
// (`contextChangeEvent`): the whole context when none was sent since the load of the tab, else the path when it changed
// and only the flags whose value changed; nothing when nothing changed. Never throws: a context set before the app
// configures the activity module is lost.
export const setContext = (context: ActivityContext): void => {
    try {
        setCurrentContext(context);
        const change = getUnsentContextChange();
        if (change === null) {
            return;
        }
        // Sent before the event that carries it, so that the event does not carry it twice.
        setSentContext(context);
        trackEvent(getActivityConfig().contextChangeEvent, change);
    } catch {
        // The context is lost; the app goes on.
    }
};
