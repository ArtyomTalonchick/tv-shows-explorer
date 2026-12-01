import { withViewTransition } from "~/lib/screen/withViewTransition";
import { loadShows } from "~/tasks/search/loadShows";
import { RESULTS_CHANGE_TRANSITION } from "~/App/SearchPage/constants";

type UsePresenterResult = {
    // Sends the current query again; the results go from the error to the loading state and to the answer in view
    // transitions.
    onRetry: () => void;
};

export const usePresenter = (): UsePresenterResult => {
    const handleRetry = (): void => {
        void loadShows({ present: withViewTransition(RESULTS_CHANGE_TRANSITION) });
    };

    return { onRetry: handleRetry };
};
