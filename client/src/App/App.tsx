import { Flex } from "@chakra-ui/react";
import type { FC } from "react";
import { Navigate, Route, Routes } from "react-router";
import { Toaster } from "~/ui-kit/Toaster/Toaster";
import { AdminLayout } from "./AdminLayout/AdminLayout";
import { ActivityAdminPage } from "./ActivityAdminPage/ActivityAdminPage";
import { ActivityContextTracker } from "./ActivityContextTracker/ActivityContextTracker";
import { AnnouncementBanner } from "./AnnouncementBanner/AnnouncementBanner";
import { AuthCardTransition } from "./AuthCardTransition/AuthCardTransition";
import { FavoritesDrawer } from "./FavoritesDrawer/FavoritesDrawer";
import { FlagsAdminPage } from "./FlagsAdminPage/FlagsAdminPage";
import { PageTransition } from "./PageTransition/PageTransition";
import { RouteChangeTransition } from "./RouteChangeTransition/RouteChangeTransition";
import { SearchPage } from "./SearchPage/SearchPage";
import { SignInPage } from "./SignInPage/SignInPage";
import { SignUpPage } from "./SignUpPage/SignUpPage";
import { usePresenter } from "./_logic/usePresenter";

// The page of the address with the announcement banner above it, and what floats above it on every page: the
// favourites list and the toasts. An unknown address is replaced by the search. The pages of the admin area lie under
// a layout route of their own, and `/admin` alone is an unknown address. Each page lies in a `PageTransition`, which
// animates a change of the page and not of the address inside it; the banner lies outside them and stays. The two
// fill the viewport together: a page takes the height the banner leaves, so the banner adds no scroll. The page and
// the flags are told to the activity as the context of its events, but on the pages of the admin area, which are the
// owner's. The table of the routes keeps a route a line, so adding a page changes one line.
export const App: FC = () => {
    usePresenter();

    return (
        <>
            <Flex direction="column" minH="100dvh">
                <AnnouncementBanner />
                {/* prettier-ignore */}
                <Routes>
                    <Route path="/" element={<PageTransition page="search"><SearchPage /></PageTransition>} />
                    <Route path="/sign-in" element={<PageTransition page="sign-in"><SignInPage /></PageTransition>} />
                    <Route path="/sign-up" element={<PageTransition page="sign-up"><SignUpPage /></PageTransition>} />
                    <Route path="/admin" element={<PageTransition page="admin"><AdminLayout /></PageTransition>}>
                        <Route index element={<Navigate to="/" replace />} />
                        <Route path="flags" element={<PageTransition page="flags"><FlagsAdminPage /></PageTransition>} />
                        <Route path="analytics/:id?" element={<PageTransition page="analytics"><ActivityAdminPage /></PageTransition>} />
                    </Route>
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Flex>
            <RouteChangeTransition />
            <AuthCardTransition />
            <FavoritesDrawer />
            <Toaster />
            <ActivityContextTracker />
        </>
    );
};
