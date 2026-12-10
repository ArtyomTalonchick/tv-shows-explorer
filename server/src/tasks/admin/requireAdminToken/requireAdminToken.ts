import { timingSafeEqual } from "node:crypto";
import type { MiddlewareHandler } from "hono";
import { digest } from "./digest";

// Where a route takes the admin token from: the `X-Admin-Token` header, or the `token` of the query for a link opened
// in the address bar, which sends no headers.
type TokenSource = "header" | "query";

// What a request without the token is told, by where the route takes it from.
const MISSING_TOKEN = {
    header: "Send the admin token in X-Admin-Token",
    query: "Open the link with the admin token in ?token=",
} satisfies Record<TokenSource, string>;

// Lets a request through only with the admin token, `ADMIN_TOKEN`, taken from where `from` says; otherwise answers
// 403. Without an `ADMIN_TOKEN` set, the routes it closes are closed to everyone. The token is the access while there are no
// admin accounts: this check is the one place a real role takes later.
export const requireAdminToken = (from: TokenSource): MiddlewareHandler => {
    return async (context, next) => {
        const expected = process.env.ADMIN_TOKEN ?? "";
        const given = (from === "header" ? context.req.header("X-Admin-Token") : context.req.query("token")) ?? "";
        const valid = expected !== "" && timingSafeEqual(digest(given), digest(expected));
        if (!valid) {
            return context.json({ error: MISSING_TOKEN[from] }, 403);
        }
        await next();
    };
};
