import { useLocation } from "react-router";

type UsePresenterResult = {
    // «Sign in» carries the page's history state on, so the show a guest bookmarked goes with them to the sign-in.
    state: unknown;
};

export const usePresenter = (): UsePresenterResult => {
    const { state } = useLocation();

    return { state };
};
