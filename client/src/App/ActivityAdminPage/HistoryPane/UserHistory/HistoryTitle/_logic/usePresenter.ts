import { ANONYMOUS_ID } from "@tv-shows-explorer/shared";
import { useParams } from "react-router";
import { useUserById, useUsersStatus } from "~/stores/activityUsersStore";

type UsePresenterResult = {
    // The users are being read: the title shows its skeleton.
    loading: boolean;
    // The email of the chosen user, or the name of the anonymous group; null while the users load, or when they could
    // not be read.
    text: string | null;
};

// The title of the history pane: whose history it is.
export const usePresenter = (): UsePresenterResult => {
    // The pane shows only with an id in the address.
    const { id = "" } = useParams();
    const status = useUsersStatus();
    const user = useUserById(id);

    if (id === ANONYMOUS_ID) {
        return { loading: false, text: "Anonymous" };
    }
    return { loading: status === "loading", text: user?.email ?? null };
};
