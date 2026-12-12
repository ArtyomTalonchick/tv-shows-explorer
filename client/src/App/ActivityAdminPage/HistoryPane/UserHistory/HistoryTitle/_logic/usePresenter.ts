import { useParams } from "react-router";
import { formatGuestName } from "~/logic/activity/formatGuestName";
import { useGuestById, useUserById, useUsersStatus } from "~/stores/activityUsersStore";

type UsePresenterResult = {
    // The users are being read: the title shows its skeleton.
    loading: boolean;
    // The email of the chosen user, or the name of the chosen guest; null while the users load, or when they could
    // not be read.
    text: string | null;
};

// The title of the history pane: whose history it is.
export const usePresenter = (): UsePresenterResult => {
    // The pane shows only with an id in the address.
    const { id = "" } = useParams();
    const status = useUsersStatus();
    const user = useUserById(id);
    const guest = useGuestById(id);

    if (guest) {
        return { loading: false, text: formatGuestName(guest.id) };
    }
    return { loading: status === "loading", text: user?.email ?? null };
};
