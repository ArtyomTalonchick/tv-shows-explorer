import { reloadActivityUsers } from "./_tasks/reloadActivityUsers";

type UsePresenterResult = {
    // Reads the users again.
    onRetry: () => void;
};

export const usePresenter = (): UsePresenterResult => {
    const handleRetry = () => void reloadActivityUsers();

    return { onRetry: handleRetry };
};
