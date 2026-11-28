import { useFavoritesDrawerStore } from "~/App/_stores/useFavoritesDrawerStore";
import { clearRemovedInStore } from "~/stores/favoritesStore";

type UsePresenterResult = {
    // Opens the list without the rows removed in it last time.
    open: () => void;
};

export const usePresenter = (): UsePresenterResult => {
    const setIsOpen = useFavoritesDrawerStore((state) => state.setIsOpen);

    return {
        open: () => {
            clearRemovedInStore();
            setIsOpen(true);
        },
    };
};
