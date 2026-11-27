import { Global } from "@emotion/react";
import type { FC } from "react";
import { usePresenter } from "./_logic/usePresenter";

// The styles of a genre change: the cards move to their new places. Global, as the view transition pseudo-elements
// hang on <html>; mounted with the list, which renders the cards before and after the change.
export const GenreChangeTransition: FC = () => {
    const global = usePresenter();

    return <Global {...global} />;
};
