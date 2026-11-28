import { Global } from "@emotion/react";
import type { FC } from "react";
import { usePresenter } from "./_logic/usePresenter";

// The styles of a page change between the search and the sign-in and sign-up pages. Global, as the view transition
// pseudo-elements hang on <html>.
export const RouteChangeTransition: FC = () => {
    const global = usePresenter();

    return <Global {...global} />;
};
