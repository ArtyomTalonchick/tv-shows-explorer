import { useEffect } from "react";
import { useStatus } from "~/stores/flagsAdminStore";
import type { FlagsStatus } from "~/types/FlagsStatus";
import { readFlags } from "./_tasks/readFlags";

type UsePresenterResult = {
    status: FlagsStatus;
};

// The flags are read when the page opens. The token of the link is checked by the admin area around the page.
export const usePresenter = (): UsePresenterResult => {
    const status = useStatus();

    useEffect(() => {
        void readFlags();
    }, []);

    return { status };
};
