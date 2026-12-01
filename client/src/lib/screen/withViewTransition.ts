import { flushSync } from "react-dom";

// The last view transition started or waiting to start.
const queue: { last: Promise<void> } = { last: Promise.resolve() };

// Gives the function that runs a React state update as a view transition of a type: the browser animates from the
// page before the update to the page after it, by the styles the app keeps under `:active-view-transition-type(<type>)`.
// A transition still running is never cut short: the update waits until it, and every one queued before, has
// finished. Without the View Transitions API, or without its types, the update just runs. Resolves once the animation
// has finished.
export const withViewTransition =
    (type: string) =>
    async (update: () => void): Promise<void> => {
        if (typeof document.startViewTransition !== "function" || typeof window.ViewTransitionTypeSet !== "function") {
            update();
            return;
        }

        const previous = queue.last;
        const run = async (): Promise<void> => {
            try {
                await previous;
            } catch {
                // A transition that failed does not hold up the next one: its own caller hears of it.
            }
            // flushSync makes React render the new page inside the callback, so the browser captures it.
            await document.startViewTransition({ update: () => flushSync(update), types: [type] }).finished;
        };
        queue.last = run();
        await queue.last;
    };
