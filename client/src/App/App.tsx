import type { FC } from "react";
import { Navigate, Route, Routes } from "react-router";
import { Toaster } from "~/ui-kit/Toaster/Toaster";
import { FavoritesDrawer } from "./FavoritesDrawer/FavoritesDrawer";
import { FlagsAdminPage } from "./FlagsAdminPage/FlagsAdminPage";
import { RouterTransition } from "./RouterTransition/RouterTransition";
import { SearchPage } from "./SearchPage/SearchPage";
import { SignInPage } from "./SignInPage/SignInPage";
import { SignUpPage } from "./SignUpPage/SignUpPage";
import { usePresenter } from "./_logic/usePresenter";

// The page of the address, and what floats above it on every page: the favourites list and the toasts. An unknown
// address is replaced by the search, and so are the sign-in and sign-up pages for a signed-in user. The flags admin
// page is linked from nowhere: it is opened by the flags link. The pages lie in one layout route, which animates a
// change of the page.
export const App: FC = () => {
    const { isSignedIn } = usePresenter();

    return (
        <>
            <Routes>
                <Route element={<RouterTransition />}>
                    <Route path="/" element={<SearchPage />} />
                    <Route path="/sign-in" element={isSignedIn ? <Navigate to="/" replace /> : <SignInPage />} />
                    <Route path="/sign-up" element={isSignedIn ? <Navigate to="/" replace /> : <SignUpPage />} />
                    <Route path="/admin/flags" element={<FlagsAdminPage />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
            </Routes>
            <FavoritesDrawer />
            <Toaster />
        </>
    );
};
