import { getClickTrackingProps, type ClickTrackingProps } from "~/lib/activity";
import { withViewTransition } from "~/lib/viewTransition";
import { loadShows } from "~/tasks/search/loadShows/loadShows";
import { RESULTS_CHANGE_TRANSITION } from "~/App/SearchPage/constants";

type UsePresenterResult = {
    // Sends the current query again; the results go from the error to the loading state and to the answer in view
    // transitions.
    onRetry: () => void;
    // Retry reports its click.
    retryTrackingProps: ClickTrackingProps;
};

export const usePresenter = (): UsePresenterResult => {
    const handleRetry = (): void => {
        void loadShows({ present: withViewTransition(RESULTS_CHANGE_TRANSITION) });
    };

    return { onRetry: handleRetry, retryTrackingProps: getClickTrackingProps("searchRetry") };
};
