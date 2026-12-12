import type { FC } from "react";
import { usePresenter } from "./_logic/usePresenter";

// Tells the activity the context of the events — the page and the flags — on every change of them; shows nothing.
// Rendered once, inside the router.
export const ActivityContextTracker: FC = () => {
    usePresenter();

    return null;
};
