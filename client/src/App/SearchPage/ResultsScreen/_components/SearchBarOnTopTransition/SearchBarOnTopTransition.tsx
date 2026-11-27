import { Global } from "@emotion/react";
import type { FC } from "react";
import { usePresenter } from "./_logic/usePresenter";
import type { SearchBarOnTopTransitionProps } from "./_logic/usePresenter";

// Keeps the header above the results in a view transition of a type, as on a scroll: a scenario that moves the
// results renders it with its own type. Global, as the view transition pseudo-elements hang on <html>.
export const SearchBarOnTopTransition: FC<SearchBarOnTopTransitionProps> = (props) => {
    const global = usePresenter(props);

    return <Global {...global} />;
};
