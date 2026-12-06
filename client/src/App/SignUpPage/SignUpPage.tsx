import type { FC } from "react";
import { SignUpClosed } from "./SignUpClosed/SignUpClosed";
import { SignUpForm } from "./SignUpForm/SignUpForm";
import { usePresenter } from "./_logic/usePresenter";

// The sign-up page at /sign-up: the form while sign-up is open, and why there is none while it is closed.
export const SignUpPage: FC = () => {
    const { isOpen } = usePresenter();

    if (!isOpen) {
        return <SignUpClosed />;
    }
    return <SignUpForm />;
};
