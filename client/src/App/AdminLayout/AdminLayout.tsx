import { Box, Container, Link } from "@chakra-ui/react";
import type { FC } from "react";
import { Link as RouterLink, Outlet } from "react-router";
import { Logo } from "~/App/_components/Logo/Logo";
import { AdminDenied } from "./AdminDenied/AdminDenied";
import { AdminFailed } from "./AdminFailed/AdminFailed";
import { AdminNav } from "./AdminNav/AdminNav";
import { usePresenter, type AdminContent } from "./_logic/usePresenter";

// What the area shows below its header.
const CONTENTS = {
    page: Outlet,
    denied: AdminDenied,
    failed: AdminFailed,
} satisfies Record<AdminContent, FC>;

// The layout route of the admin area, `/admin`: .bar of design/v0.5 — the logo and the navigation between the pages,
// stuck to the top over the page that scrolls under it — and the page of the address below. No page of the app links
// to the admin area: it is opened by the admin link, and a link whose token is refused or cannot be checked shows,
// in place of the page, what to do.
export const AdminLayout: FC = () => {
    const content = usePresenter();
    const Content = CONTENTS[content];

    return (
        <Box flex="1" display="flex" flexDirection="column">
            <Box
                as="header"
                position="sticky"
                top="0"
                zIndex="3"
                borderBottomWidth="1px"
                borderColor="border"
                bg="bg.glass"
                backdropFilter="blur({blurs.glass})"
            >
                <Container
                    maxW="content"
                    px={{ base: "4", md: "12" }}
                    py="4"
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    gap={{ base: "3", md: "8" }}
                >
                    <Link
                        asChild
                        aria-label="tv/explorer — back to start"
                        rounded="sm"
                        focusRingColor="accent.solid"
                        _hover={{ textDecoration: "none" }}
                    >
                        <RouterLink to="/">
                            <Logo />
                        </RouterLink>
                    </Link>
                    <AdminNav />
                </Container>
            </Box>
            <Content />
        </Box>
    );
};
