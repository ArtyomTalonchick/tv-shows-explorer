import type { FC } from "react";
import { usePresenter, type PageViewTrackerProps } from "./_logic/usePresenter";

export type { PageViewTrackerProps } from "./_logic/usePresenter";

// Tracks the pages the user opens, except those under `untrackedPrefix`; shows nothing. Rendered once, inside the
// router.
export const PageViewTracker: FC<PageViewTrackerProps> = (props) => {
    usePresenter(props);

    return null;
};
