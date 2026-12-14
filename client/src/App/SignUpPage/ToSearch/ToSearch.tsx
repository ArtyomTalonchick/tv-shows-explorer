import type { FC } from "react";
import { Navigate } from "react-router";

// The way of a signed-in user from the sign-up page to the search, in place of the history entry.
export const ToSearch: FC = () => {
    return <Navigate to="/" replace />;
};
