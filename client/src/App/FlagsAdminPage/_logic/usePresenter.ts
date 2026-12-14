import { useEffect } from "react";
import { useStatus } from "../_stores/flagsAdminStore";
import type { FlagsStatus } from "../types";
import { ensureFlags } from "./_tasks/ensureFlags";

type UsePresenterResult = {
    status: FlagsStatus;
};

// The flags are read when the page first opens. The token of the link is checked by the admin area around the page.
export const usePresenter = (): UsePresenterResult => {
    const status = useStatus();

    useEffect(() => {
        void ensureFlags();
    }, []);

    return { status };
};
