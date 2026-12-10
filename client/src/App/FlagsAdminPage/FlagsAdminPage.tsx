import { Box, Heading, Text } from "@chakra-ui/react";
import type { FC } from "react";
import type { FlagsStatus } from "~/types/FlagsStatus";
import { FlagList } from "./FlagList/FlagList";
import { FlagsFailed } from "./FlagsFailed/FlagsFailed";
import { FlagsDenied } from "./FlagsDenied/FlagsDenied";
import { FlagsLoading } from "./FlagsLoading/FlagsLoading";
import { usePresenter } from "./_logic/usePresenter";

// What the page shows below its title, by where the check of the token is.
const CONTENTS = {
    checking: FlagsLoading,
    valid: FlagList,
    denied: FlagsDenied,
    failed: FlagsFailed,
} satisfies Record<FlagsStatus, FC>;

// The flags admin page of design/v0.4, `/admin/flags`, under the header of the admin area: the title, and every flag
// of the registry in a narrow column. It shows the flags only to the token of the admin link.
export const FlagsAdminPage: FC = () => {
    const { status } = usePresenter();
    const Content = CONTENTS[status];

    return (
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
            <Content />
        </Box>
    );
};
