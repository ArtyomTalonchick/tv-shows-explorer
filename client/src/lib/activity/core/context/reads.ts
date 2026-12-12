import { activityContextState, type ActivityContext } from "./activityContextState";

// The context of this moment; `null` until the app configures the activity module.
export const getCurrentContext = (): ActivityContext | null => {
    return activityContextState.current;
};

// The flags of `current` whose value differs from `sent`.
const getChangedFlags = (
    sent: ActivityContext["flags"],
    current: ActivityContext["flags"],
): ActivityContext["flags"] => {
    return Object.fromEntries(Object.entries(current).filter(([name, value]) => !Object.is(sent[name], value)));
};

// What the context of this moment changed since the queue last got it: the whole
// context when the queue got none since the load of the tab, else the path when it changed and only the flags whose
// value changed. `null` when nothing changed.
export const getUnsentContextChange = (): Partial<ActivityContext> | null => {
    const { current, sent } = activityContextState;
    if (current === null) {
        return null;
    }
    if (sent === null) {
        return current;
    }
    const flags = getChangedFlags(sent.flags, current.flags);
    const isPathChanged = current.path !== sent.path;
    const areFlagsChanged = Object.keys(flags).length > 0;
    if (!isPathChanged && !areFlagsChanged) {
        return null;
    }
    return { ...(isPathChanged && { path: current.path }), ...(areFlagsChanged && { flags }) };
};
