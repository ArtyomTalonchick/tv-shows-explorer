// The value a flag control shows: the one being written while a write of the flag runs, else the saved one. A write
// of `null` (a reset to no text) is a value being written too: only `undefined` means no write.
export const getShownFlagValue = <T>(saved: T, pending: T | undefined): T => {
    if (pending === undefined) {
        return saved;
    }
    return pending;
};
