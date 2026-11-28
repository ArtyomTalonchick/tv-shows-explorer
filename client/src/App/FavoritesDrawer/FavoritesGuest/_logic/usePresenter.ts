import { closeDrawerInStore } from "~/App/_stores/favoritesDrawerStore";

type UsePresenterResult = {
    // Both links leave the page under the drawer, so they close it.
    close: () => void;
};

export const usePresenter = (): UsePresenterResult => {
    return {
        close: closeDrawerInStore,
    };
};
