// The admin token of an admin link, from the hash of its address, `#token=…`, or "" when it has none. The token comes
// in the hash so that it is neither sent with the page nor put in a `Referer`.
export const getTokenFromHash = (hash: string): string => {
    return new URLSearchParams(hash.slice(1)).get("token") ?? "";
};
