import { activityContextState, type ActivityContext } from "./activityContextState";

// What `getChange` gives for a value that did not change: a value of its own, as any value — `undefined` too — can be
// a change.
const UNCHANGED = Symbol("unchanged");

// Whether a value is a plain object, compared by its own values rather than as a whole.
const isRecord = (value: unknown): value is Record<string, unknown> => {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};

// What `next` changes in `sent`: of two plain objects, an object of only the values that changed, compared the same way
// one by one; of anything else, `next` itself when it differs. `UNCHANGED` when nothing changed.
const getChange = (sent: unknown, next: unknown): unknown => {
    if (!isRecord(sent) || !isRecord(next)) {
        return Object.is(sent, next) ? UNCHANGED : next;
    }
    const changes = Object.entries(next)
        .map(([key, value]) => [key, getChange(sent[key], value)])
        .filter(([, change]) => change !== UNCHANGED);
    return changes.length > 0 ? Object.fromEntries(changes) : UNCHANGED;
};

// What `next` changes in the context last tracked: the whole context when none was tracked since the load of the tab,
// else only the values that changed. `null` when nothing changed.
export const getContextChange = (next: ActivityContext): Partial<ActivityContext> | null => {
    const { sent } = activityContextState;
    if (sent === null) {
        return next;
    }
    const change = getChange(sent, next);
    return isRecord(change) ? change : null;
};
