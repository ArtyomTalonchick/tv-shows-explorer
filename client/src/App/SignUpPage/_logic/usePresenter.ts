import { useFeatureFlag } from "~/lib/featureFlags";
import { useIsSignedIn } from "~/stores/sessionStore";

// What the page shows: the way to the search for a signed-in user, after a sign-up or opening the page signed in;
// why there is no form while sign-up is closed (the `signUp` flag, followed with no reload); else the form.
export type SignUpContent = "signedIn" | "closed" | "form";

export const usePresenter = (): SignUpContent => {
    const isSignedIn = useIsSignedIn();
    const isOpen = useFeatureFlag("signUp");

    if (isSignedIn) {
        return "signedIn";
    }
    if (!isOpen) {
        return "closed";
    }
    return "form";
};
