import { activityContextState, type ActivityContext } from "./activityContextState";

// The flags of `next` whose value differs from `sent`.
const getChangedFlags = (sent: ActivityContext["flags"], next: ActivityContext["flags"]): ActivityContext["flags"] => {
    return Object.fromEntries(Object.entries(next).filter(([name, value]) => !Object.is(sent[name], value)));
};

// What `next` changes in the context last tracked: the whole context when none was tracked since the load of the tab,
// else the path when it changed and only the flags whose value changed. `null` when nothing changed.
export const getContextChange = (next: ActivityContext): Partial<ActivityContext> | null => {
    const { sent } = activityContextState;
    if (sent === null) {
        return next;
    }
    const flags = getChangedFlags(sent.flags, next.flags);
    const isPathChanged = next.path !== sent.path;
    const areFlagsChanged = Object.keys(flags).length > 0;
    if (!isPathChanged && !areFlagsChanged) {
        return null;
    }
    return { ...(isPathChanged && { path: next.path }), ...(areFlagsChanged && { flags }) };
};
