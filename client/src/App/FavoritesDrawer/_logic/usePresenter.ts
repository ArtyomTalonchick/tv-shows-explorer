import type { DrawerProps } from "~/ui-kit/Drawer/Drawer";
import { closeDrawerInStore, useIsDrawerOpen } from "~/App/_stores/favoritesDrawerStore";
import { useFavoritesCount, useRemovedCount } from "~/stores/favoritesStore";
import { useIsSignedIn } from "~/stores/sessionStore";
import { chooseContent, type FavoritesContent } from "./_utils/chooseContent";

export type { FavoritesContent } from "./_utils/chooseContent";

type UsePresenterResult = {
    // The title is the View's child component.
    drawer: Omit<DrawerProps, "title" | "children">;
    content: FavoritesContent;
};

export const usePresenter = (): UsePresenterResult => {
    const isSignedIn = useIsSignedIn();
    const isOpen = useIsDrawerOpen();
    const count = useFavoritesCount();
    const removedCount = useRemovedCount();

    return {
        drawer: {
            open: isOpen,
            onClose: closeDrawerInStore,
            eyebrow: "Your list",
            closeLabel: "Close favourites",
        },
        content: chooseContent({ isSignedIn, count, removedCount }),
    };
};
