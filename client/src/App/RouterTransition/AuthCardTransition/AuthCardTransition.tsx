import { Global } from "@emotion/react";
import type { FC } from "react";
import { usePresenter } from "./_logic/usePresenter";

// The styles of the card's change between the sign-in and the sign-up pages. Global, as the view transition
// pseudo-elements hang on <html>.
export const AuthCardTransition: FC = () => {
    const global = usePresenter();

    return <Global {...global} />;
};
