import { Flex } from "@chakra-ui/react";
import type { FC } from "react";
import { Navigate, Route, Routes } from "react-router";
import { Toaster } from "~/ui-kit/Toaster/Toaster";
import { AdminLayout } from "./AdminLayout/AdminLayout";
import { ActivityAdminPage } from "./ActivityAdminPage/ActivityAdminPage";
import { ActivityContextTracker } from "./ActivityContextTracker/ActivityContextTracker";
import { AnnouncementBanner } from "./AnnouncementBanner/AnnouncementBanner";
import { FavoritesDrawer } from "./FavoritesDrawer/FavoritesDrawer";
import { FlagsAdminPage } from "./FlagsAdminPage/FlagsAdminPage";
import { RouterTransition } from "./RouterTransition/RouterTransition";
import { SearchPage } from "./SearchPage/SearchPage";
import { SignInPage } from "./SignInPage/SignInPage";
import { SignUpPage } from "./SignUpPage/SignUpPage";
import { usePresenter } from "./_logic/usePresenter";

// The page of the address with the announcement banner above it, and what floats above it on every page: the
// favourites list and the toasts. An unknown address is replaced by the search, and so are the sign-in and sign-up
// pages for a signed-in user. The pages of the admin area lie under a layout route of their own, and `/admin` alone
// is an unknown address. The pages lie in one layout route, which animates a change of the page; the banner lies
// outside it and stays. The two fill the viewport together: a page takes the height the banner leaves, so the banner
// adds no scroll. The page and the flags are told to the activity as the context of its events, but on the pages of
// the admin area, which are the owner's.
export const App: FC = () => {
    const { isSignedIn } = usePresenter();

    return (
        <>
            <Flex direction="column" minH="100dvh">
                <AnnouncementBanner />
                <Routes>
                    <Route element={<RouterTransition />}>
                        <Route path="/" element={<SearchPage />} />
                        <Route path="/sign-in" element={isSignedIn ? <Navigate to="/" replace /> : <SignInPage />} />
                        <Route path="/sign-up" element={isSignedIn ? <Navigate to="/" replace /> : <SignUpPage />} />
                        <Route path="/admin" element={<AdminLayout />}>
                            <Route index element={<Navigate to="/" replace />} />
                            <Route path="flags" element={<FlagsAdminPage />} />
                            <Route path="analytics/:id?" element={<ActivityAdminPage />} />
                        </Route>
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Route>
                </Routes>
            </Flex>
            <FavoritesDrawer />
            <Toaster />
            <ActivityContextTracker />
        </>
    );
};
