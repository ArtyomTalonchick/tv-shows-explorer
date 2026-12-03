import { Box, Container, Heading, Link, Text } from "@chakra-ui/react";
import type { FC } from "react";
import { Link as RouterLink } from "react-router";
import { Logo } from "~/App/_components/Logo/Logo";
import { FlagList } from "./FlagList/FlagList";

// The flags admin page of design/v0.4, `/admin/flags`: the compact header with the logo, the title, and every flag
// of the registry in a narrow column. No page of the app links to it.
export const FlagsAdminPage: FC = () => {
    return (
        <Box minH="100dvh" display="flex" flexDirection="column">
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
            <Box
                as="main"
                flex="1"
                display="flex"
                flexDirection="column"
                w="full"
                maxW="admin"
                mx="auto"
                pt={{ base: "8", md: "12" }}
                pb={{ base: "10", md: "16" }}
                px={{ base: "4", md: "12" }}
            >
                <Box as="header" mb="8">
                    <Text textStyle="eyebrow">Admin</Text>
                    <Heading as="h1" textStyle="title" my="3">
                        Feature flags
                    </Heading>
                    <Text textStyle="lead">A change reaches every open page at once.</Text>
                </Box>
                <FlagList />
            </Box>
        </Box>
    );
};
