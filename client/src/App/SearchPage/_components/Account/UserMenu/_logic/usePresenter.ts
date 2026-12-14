import { useEmail } from "~/stores/sessionStore";
import { signOut } from "~/tasks/session/signOut";

type UsePresenterResult = {
    // The signed-in user's email: the trigger's name, and in full in the panel.
    email: string;
    // The avatar's letter, the first of the email.
    initial: string;
    onSignOut: () => void;
};

export const usePresenter = (): UsePresenterResult => {
    const email = useEmail() ?? "";

    return {
        email,
        initial: email.charAt(0),
        onSignOut: signOut,
    };
};
