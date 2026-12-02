// The last view transition started or waiting to start.
const queue: { last: Promise<void> } = { last: Promise.resolve() };

// Runs `update` as a view transition of a type: the browser animates from the page before the update to the page
// after it, by the styles kept under `:active-view-transition-type(<type>)`. `update` must change the page by the time
// it returns. A transition still running is never cut short: the update waits until it, and every one queued before,
// has finished. Without the View Transitions API, or without its types, the update just runs. Resolves once the
// animation has finished.
export const startViewTransition = async (type: string, update: () => void): Promise<void> => {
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
        await document.startViewTransition({ update, types: [type] }).finished;
    };
    queue.last = run();
    await queue.last;
};
