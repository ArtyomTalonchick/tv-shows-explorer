import { timingSafeEqual } from "node:crypto";
import type { MiddlewareHandler } from "hono";
import { digest } from "./digest";

// Lets a request through only with the admin token, `ADMIN_TOKEN`, in the `X-Admin-Token` header; otherwise answers
// 403. Without an `ADMIN_TOKEN` set, the routes it closes are closed to everyone. The token is the access while there are no
// admin accounts: this check is the one place a real role takes later.
export const requireAdminToken: MiddlewareHandler = async (context, next) => {
    const expected = process.env.ADMIN_TOKEN ?? "";
    const given = context.req.header("X-Admin-Token") ?? "";
    const valid = expected !== "" && timingSafeEqual(digest(given), digest(expected));
    if (!valid) {
        return context.json({ error: "Send the admin token in X-Admin-Token" }, 403);
    }
    await next();
};
