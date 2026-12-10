import { useLocation } from "react-router";

type UsePresenterResult = {
    // The addresses of the pages, with the hash of the current one: the admin token goes on with the owner.
    flagsTo: string;
    analyticsTo: string;
};

export const usePresenter = (): UsePresenterResult => {
    const { hash } = useLocation();

    return { flagsTo: `/admin/flags${hash}`, analyticsTo: `/admin/analytics${hash}` };
};
