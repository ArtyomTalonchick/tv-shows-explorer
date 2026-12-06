import { closeDrawerInStore } from "~/App/_stores/favoritesDrawerStore";
import { useFeatureFlag } from "~/lib/featureFlags";

type UsePresenterResult = {
    // The link leaves the page under the drawer, so it closes it.
    close: () => void;
};

// The line shows only while new accounts can be created: the `signUp` flag.
export const usePresenter = (): UsePresenterResult | null => {
    const isSignUpOpen = useFeatureFlag("signUp");

    if (!isSignUpOpen) {
        return null;
    }
    return { close: closeDrawerInStore };
};
