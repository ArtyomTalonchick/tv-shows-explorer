import type { MiddlewareHandler } from "hono";

// The deployed server answers in 150–200 ms, the local one in a few, and the app's waits (the view transitions of the
// results) look different by it. So locally every answer waits a random time between these, as it does for the app's
// users.
const MIN_DELAY_MS = 100;
const MAX_DELAY_MS = 250;

// Holds the answer back by the delay before the route runs; only the local start uses it.
export const delayAnswers: MiddlewareHandler = async (_context, next) => {
    const delayMs = MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS);
    await new Promise((resolve) => setTimeout(resolve, delayMs));
    await next();
};
