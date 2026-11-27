import { Global } from "@emotion/react";
import type { FC } from "react";
import { usePresenter } from "./_logic/usePresenter";

// The styles of a page change: the grid slides by its direction. Global, as the view transition pseudo-elements hang
// on <html>; mounted with the list, which renders the grid before and after the change.
export const PageChangeTransition: FC = () => {
    const global = usePresenter();

    return <Global {...global} />;
};
