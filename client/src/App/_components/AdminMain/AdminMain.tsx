import { Box, Heading, Text, type BoxProps } from "@chakra-ui/react";
import type { FC, ReactNode } from "react";

type AdminMainProps = {
    title: string;
    lead: string;
    // How wide the page is: a narrow column (the flags), or the width of the app (.admin--wide).
    width: "narrow" | "wide";
    children: ReactNode;
};

type Width = AdminMainProps["width"];

const WIDTH_STYLES = {
    narrow: { maxW: "admin" },
    wide: { maxW: "content" },
} satisfies Record<Width, BoxProps>;

// .admin of design/v0.5: a page of the admin area below its header — the eyebrow, the title, the lead, then the
// content of the page.
export const AdminMain: FC<AdminMainProps> = ({ title, lead, width, children }) => {
    return (
        <Box
            as="main"
            flex="1"
            display="flex"
            flexDirection="column"
            w="full"
            mx="auto"
            pt={{ base: "8", md: "12" }}
            pb={{ base: "10", md: "16" }}
            px={{ base: "4", md: "12" }}
            {...WIDTH_STYLES[width]}
        >
            <Box as="header" mb={{ base: "6", md: "8" }}>
                <Text textStyle="eyebrow">Admin</Text>
                <Heading as="h1" textStyle="title" my="3">
                    {title}
                </Heading>
                <Text textStyle="lead">{lead}</Text>
            </Box>
            {children}
        </Box>
    );
};
