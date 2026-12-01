import type { Handler } from "hono";

// `GET /api/flags/token`: 204 with no body when the request has passed `requireFlagsToken`, so a page opened by a
// link can tell a valid token from a wrong one before it writes.
export const getFlagsToken: Handler = (context) => {
    return context.body(null, 204);
};
