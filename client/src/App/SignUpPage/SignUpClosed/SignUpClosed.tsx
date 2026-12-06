import { Button } from "@chakra-ui/react";
import type { FC } from "react";
import { Link as RouterLink } from "react-router";
import { AuthPage } from "~/App/_components/AuthPage/AuthPage";
import { usePresenter } from "./_logic/usePresenter";

// The sign-up page while sign-up is closed, `sign-up-closed` of design/v0.4: why there is no form, and the way to
// sign in.
export const SignUpClosed: FC = () => {
    const { state } = usePresenter();

    return (
        <AuthPage
            eyebrow="New here"
            title="Sign-up is closed"
            text="New accounts can’t be created right now. Come back later, or sign in if you already have an account."
        >
            <Button asChild size="md" w="full">
                <RouterLink to="/sign-in" state={state}>
                    Sign in
                </RouterLink>
            </Button>
        </AuthPage>
    );
};
