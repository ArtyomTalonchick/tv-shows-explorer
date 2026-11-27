import { Global } from "@emotion/react";
import type { FC } from "react";
import { usePresenter } from "./_logic/usePresenter";

// The styles of the swap of the start hero and the results screen. Global, as the view transition pseudo-elements
// hang on <html>; mounted while the search page is open, which renders both screens of the swap.
export const Transition: FC = () => {
    const global = usePresenter();

    return <Global {...global} />;
};
