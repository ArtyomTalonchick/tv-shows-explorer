import { useFavoritesCount } from "~/stores/favoritesStore";
import { useIsSignedIn } from "~/stores/useSessionStore";

type UsePresenterResult = {
    // A guest has no list, so no number.
    hasCount: boolean;
    // 0 is shown too.
    count: number;
};

export const usePresenter = (): UsePresenterResult => {
    const hasCount = useIsSignedIn();
    const count = useFavoritesCount();

    return { hasCount, count };
};
