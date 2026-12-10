import type { Handler } from "hono";

// `GET /api/admin/token`: 204 with no body when the request has passed `requireAdminToken`, so a page of the admin area
// opened by a link can tell a valid token from a wrong one before it reads or writes.
export const getAdminToken: Handler = (context) => {
    return context.body(null, 204);
};
