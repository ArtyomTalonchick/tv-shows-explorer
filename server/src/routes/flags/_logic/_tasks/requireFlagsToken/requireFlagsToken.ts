import { timingSafeEqual } from "node:crypto";
import type { MiddlewareHandler } from "hono";
import { digest } from "./digest";

// Where a route takes the flags token from: the `X-Flags-Token` header, or the `token` of the query for a link opened
// in the address bar, which sends no headers.
type TokenSource = "header" | "query";

// What a request without the token is told, by where the route takes it from.
const MISSING_TOKEN = {
    header: "Open the flags with the flags token in X-Flags-Token",
    query: "Open the link with the flags token in ?token=",
} satisfies Record<TokenSource, string>;

// Lets a request through only with the flags token, `FLAGS_TOKEN`, taken from where `from` says; otherwise answers
// 403. Without a `FLAGS_TOKEN` set, the writes are closed to everyone. The token is the access while there are no
// admin accounts: this check is the one place a real role takes later.
export const requireFlagsToken = (from: TokenSource): MiddlewareHandler => {
    return async (context, next) => {
        const expected = process.env.FLAGS_TOKEN ?? "";
        const given = (from === "header" ? context.req.header("X-Flags-Token") : context.req.query("token")) ?? "";
        const valid = expected !== "" && timingSafeEqual(digest(given), digest(expected));
        if (!valid) {
            return context.json({ error: MISSING_TOKEN[from] }, 403);
        }
        await next();
    };
};
