import { reloadAnalyticsUsers } from "./_tasks/reloadAnalyticsUsers";

type UsePresenterResult = {
    // Reads the users again.
    onRetry: () => void;
};

export const usePresenter = (): UsePresenterResult => {
    const handleRetry = () => void reloadAnalyticsUsers();

    return { onRetry: handleRetry };
};
