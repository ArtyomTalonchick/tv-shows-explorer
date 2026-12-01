import { createHash, timingSafeEqual } from "node:crypto";
import type { MiddlewareHandler } from "hono";

// Lets a request through only with the flags token, `FLAGS_TOKEN`, in the `X-Flags-Token` header; otherwise answers
// 403. Without a `FLAGS_TOKEN` set, the writes are closed to everyone. The token is the access while there are no
// admin accounts: this check is the one place a real role takes later.
export const requireFlagsToken: MiddlewareHandler = async (context, next) => {
    // Both tokens are compared as SHA-256 hashes of one length, so neither the time of the answer nor its length
    // tells how much of the token matched.
    const digest = (text: string): Buffer => createHash("sha256").update(text).digest();
    const expected = process.env.FLAGS_TOKEN ?? "";
    const given = context.req.header("X-Flags-Token") ?? "";
    const valid = expected !== "" && timingSafeEqual(digest(given), digest(expected));
    if (!valid) {
        return context.json({ error: "Open the flags with the flags token in X-Flags-Token" }, 403);
    }
    await next();
};
