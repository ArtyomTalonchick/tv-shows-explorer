import { getActivityConfig } from "./config";
import { getContextChange, setSentContext, type ActivityContext } from "./context";
import { trackEvent } from "./trackEvent/trackEvent";

// Tracks the context of the events — the page and the flags — as an event of its own, the one the app names
// (`contextChangeEvent`): the whole context the first time after the load of the tab, then the path when it changed and
// only the flags whose value changed; nothing when nothing changed. Never throws: a context set before the app
// configures the activity module is lost.
export const setContext = (context: ActivityContext): void => {
    try {
        const change = getContextChange(context);
        if (change === null) {
            return;
        }
        trackEvent(getActivityConfig().contextChangeEvent, change);
        setSentContext(context);
    } catch {
        // The context is lost; the app goes on.
    }
};
