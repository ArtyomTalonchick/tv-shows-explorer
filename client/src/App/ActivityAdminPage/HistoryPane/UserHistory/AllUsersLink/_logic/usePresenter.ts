import { useLocation } from "react-router";

type UsePresenterResult = {
    // The address of the users list, with the hash of the current one: the admin token goes on with the owner.
    to: string;
};

export const usePresenter = (): UsePresenterResult => {
    const { hash } = useLocation();

    return { to: `/admin/analytics${hash}` };
};
