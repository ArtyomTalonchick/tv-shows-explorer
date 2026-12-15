import type { DrawerProps } from "~/ui-kit/Drawer/Drawer";
import { closeDrawerInStore, useIsDrawerOpen } from "~/App/_stores/favoritesDrawerStore";
import { useFavoritesCount, useRemovedCount } from "~/stores/favoritesStore";
import { useIsSignedIn } from "~/stores/sessionStore";

// A guest is asked to sign in; a user sees the list, or while nothing is saved how to add a show.
export type FavoritesContent = "guest" | "empty" | "list";

type UsePresenterResult = {
    // The title is the View's child component.
    drawer: Omit<DrawerProps, "title" | "children">;
    content: FavoritesContent;
};

type ChooseContentParams = {
    isSignedIn: boolean;
    // The favorites saved.
    count: number;
    // The shows removed inside the open list: each keeps its row until the list opens again.
    removedCount: number;
};

const chooseContent = ({ isSignedIn, count, removedCount }: ChooseContentParams): FavoritesContent => {
    if (!isSignedIn) {
        return "guest";
    }
    if (count === 0 && removedCount === 0) {
        return "empty";
    }
    return "list";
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
