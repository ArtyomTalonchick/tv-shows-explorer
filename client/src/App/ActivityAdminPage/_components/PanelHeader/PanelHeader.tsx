import { Box, Heading, Text } from "@chakra-ui/react";
import type { FC, ReactNode } from "react";

type PanelHeaderProps = {
    eyebrow: string;
    // The title, or its skeleton while it loads.
    title: ReactNode;
    // A line of numbers below the title, or its skeleton while they load.
    meta: ReactNode;
};

// .panel__header of design/library.
export const PanelHeader: FC<PanelHeaderProps> = ({ eyebrow, title, meta }) => {
    return (
        <Box as="header" display="grid" gap="1" p={{ base: "4", md: "6" }} borderBottomWidth="1px" borderColor="border">
            <Text textStyle="eyebrow">{eyebrow}</Text>
            <Heading
                as="h2"
                mt="1"
                fontSize="xl"
                fontWeight="extrabold"
                letterSpacing="tight"
                lineHeight="tight"
                overflowWrap="anywhere"
            >
                {title}
            </Heading>
            <Box color="fg.muted" fontSize="sm">
                {meta}
            </Box>
        </Box>
    );
};
