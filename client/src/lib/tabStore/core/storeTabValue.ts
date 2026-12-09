// Keeps `value` in the browser's session storage of the tab under `key`, as JSON, until the tab is closed. A browser
// that denies the storage keeps nothing, and the caller goes on as if it had: the value then lasts as long as the page.
export const storeTabValue = (key: string, value: unknown): void => {
    try {
        sessionStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Nothing is kept: see above.
    }
};
