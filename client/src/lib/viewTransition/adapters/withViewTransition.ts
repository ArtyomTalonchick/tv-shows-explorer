import { flushSync } from "react-dom";
import { startViewTransition } from "../core/startViewTransition";

// Gives the function that runs a React state update as a view transition of a type (see `startViewTransition`).
// flushSync makes React render the new page inside the transition's update, so the browser captures it.
export const withViewTransition =
    (type: string) =>
    async (update: () => void): Promise<void> => {
        await startViewTransition(type, () => flushSync(update));
    };
