import { openDrawerInStore } from "~/App/_stores/favoritesDrawerStore";
import { clearRemovedInStore } from "~/stores/favoritesStore";

type UsePresenterResult = {
    // Opens the list without the rows removed in it last time.
    open: () => void;
};

export const usePresenter = (): UsePresenterResult => {
    return {
        open: () => {
            clearRemovedInStore();
            openDrawerInStore();
        },
    };
};
