import { openDrawerInStore } from "~/App/_stores/favoritesDrawerStore";
import { getClickTrackingProps, type ClickTrackingProps } from "~/lib/activity";
import { clearRemovedInStore } from "~/stores/favoritesStore";

type UsePresenterResult = {
    // Opens the list without the rows removed in it last time.
    open: () => void;
    // The attributes that make the click of the button reported as activity (`clicked`).
    clickTrackingProps: ClickTrackingProps;
};

export const usePresenter = (): UsePresenterResult => {
    return {
        open: () => {
            clearRemovedInStore();
            openDrawerInStore();
        },
        clickTrackingProps: getClickTrackingProps("favoritesOpener"),
    };
};
