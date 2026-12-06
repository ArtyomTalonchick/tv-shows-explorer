import { Link, Text } from "@chakra-ui/react";
import type { FC } from "react";
import { Link as RouterLink } from "react-router";
import { usePresenter } from "./_logic/usePresenter";

// «No account yet? Sign up» under «Sign in» of a guest's drawer; nothing while sign-up is closed.
export const SignUpLink: FC = () => {
    const link = usePresenter();

    if (!link) {
        return null;
    }
    return (
        <Text color="fg.muted">
            No account yet?{" "}
            <Link asChild variant="accent">
                <RouterLink to="/sign-up" onClick={link.close}>
                    Sign up
                </RouterLink>
            </Link>
        </Text>
    );
};
