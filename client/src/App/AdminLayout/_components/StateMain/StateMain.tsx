import { Box } from "@chakra-ui/react";
import type { FC, ReactNode } from "react";

type StateMainProps = {
    children: ReactNode;
};

// The place of an admin page when the admin area shows none: a narrow column below the header, with the message that
// says why filling it.
export const StateMain: FC<StateMainProps> = ({ children }) => {
    return (
        <Box
            as="main"
            flex="1"
            display="grid"
            w="full"
            maxW="admin"
            mx="auto"
            pt={{ base: "8", md: "12" }}
            pb={{ base: "10", md: "16" }}
            px={{ base: "4", md: "12" }}
        >
            {children}
        </Box>
    );
};
