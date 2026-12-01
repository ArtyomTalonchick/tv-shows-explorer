import type { MiddlewareHandler } from "hono";
import { readFlags } from "~/tasks/flags/readFlags";

// Lets a sign-up through only while the `signUp` flag is on; otherwise answers 403, before the body is read, so no
// account is made whatever the client shows. Flags that cannot be read fail the request: the sign-up stays shut.
export const requireSignUpOpen: MiddlewareHandler = async (context, next) => {
    const flags = await readFlags();
    if (!flags.signUp) {
        return context.json({ error: "Sign-up is closed" }, 403);
    }
    await next();
};
