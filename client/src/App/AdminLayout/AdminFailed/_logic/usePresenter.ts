import { recheckAdminToken } from "./_tasks/recheckAdminToken";

type UsePresenterResult = {
    // Checks the token of the link again.
    onRetry: () => void;
};

export const usePresenter = (): UsePresenterResult => {
    const handleRetry = () => void recheckAdminToken();

    return { onRetry: handleRetry };
};
