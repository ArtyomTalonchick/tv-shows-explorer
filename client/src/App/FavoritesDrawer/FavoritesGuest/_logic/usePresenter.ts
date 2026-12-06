import { closeDrawerInStore } from "~/App/_stores/favoritesDrawerStore";

type UsePresenterResult = {
    // «Sign in» leaves the page under the drawer, so it closes it.
    close: () => void;
};

export const usePresenter = (): UsePresenterResult => {
    return {
        close: closeDrawerInStore,
    };
};
