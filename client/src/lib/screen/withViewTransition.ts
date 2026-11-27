import { flushSync } from "react-dom";

// Gives the function that runs a React state update as a view transition of a type: the browser animates from the
// page before the update to the page after it, by the styles the app keeps under `:active-view-transition-type(<type>)`.
// Without the View Transitions API, or without its types, the update just runs. Resolves once the animation has
// finished.
export const withViewTransition =
    (type: string) =>
    async (update: () => void): Promise<void> => {
        if (typeof document.startViewTransition !== "function" || typeof window.ViewTransitionTypeSet !== "function") {
            update();
            return;
        }
        // flushSync makes React render the new page inside the callback, so the browser captures it.
        await document.startViewTransition({ update: () => flushSync(update), types: [type] }).finished;
    };
