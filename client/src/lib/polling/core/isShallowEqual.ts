// Whether two objects hold the same keys with the same values, compared by `Object.is`: the values of a plain
// answer, not the objects themselves.
export const isShallowEqual = (a: object, b: object): boolean => {
    const aEntries = Object.entries(a);
    const bValues = new Map(Object.entries(b));
    const hasSameValue = ([key, value]: [string, unknown]): boolean =>
        bValues.has(key) && Object.is(value, bValues.get(key));
    return aEntries.length === bValues.size && aEntries.every(hasSameValue);
};
