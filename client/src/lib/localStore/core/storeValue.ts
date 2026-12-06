// Keeps `value` in the browser's local storage under `key`, as JSON. A browser that denies the storage keeps
// nothing, and the caller goes on as if it had: a kept value is only a head start for the next visit.
export const storeValue = (key: string, value: unknown): void => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Nothing is kept: see above.
    }
};
