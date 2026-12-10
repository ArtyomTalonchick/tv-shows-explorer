import { Box, Container, Link } from "@chakra-ui/react";
import type { FC } from "react";
import { Link as RouterLink, Outlet } from "react-router";
import { Logo } from "~/App/_components/Logo/Logo";

// The layout route of the admin area, `/admin`: the compact header with the logo, and the page of the address below
// it. No page of the app links to the admin area: it is opened by the admin link.
export const AdminLayout: FC = () => {
    return (
        <Box flex="1" display="flex" flexDirection="column">
            <Box as="header" borderBottomWidth="1px" borderColor="border" bg="bg.glass">
                <Container maxW="content" px={{ base: "4", md: "12" }} py="4" display="flex" alignItems="center">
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
                </Container>
            </Box>
            <Outlet />
        </Box>
    );
};
