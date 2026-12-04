import { Box, chakra, Skeleton } from "@chakra-ui/react";
import type { FC } from "react";
import { FlagCard } from "~/App/FlagsAdminPage/_components/FlagCard/FlagCard";
import { FLAG_NAMES } from "~/App/FlagsAdminPage/constants";

// The flags admin while the token is checked: a skeleton per row of the list.
export const FlagsLoading: FC = () => {
    return (
        <chakra.ul display="grid" gap="4" listStyleType="none" aria-busy="true">
            {FLAG_NAMES.map((name) => (
                <FlagCard key={name} control="side">
                    <Box display="grid" gap="2" aria-hidden="true">
                        <Skeleton shape="lineShort" mt="0" />
                        <Skeleton shape="line" mt="0" w="60%" />
                        <Skeleton shape="lineShort" mt="0" />
                    </Box>
                    <Skeleton shape="chip" w="{spacing.30}" aria-hidden="true" />
                </FlagCard>
            ))}
        </chakra.ul>
    );
};
