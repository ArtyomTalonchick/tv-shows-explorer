import { Box, chakra, Skeleton } from "@chakra-ui/react";
import type { FC } from "react";

// As many rows as a short list has.
const ROWS = [1, 2, 3, 4];

// The users while they load: a skeleton per row.
export const UsersLoading: FC = () => {
    return (
        <chakra.ul display="grid" gap="1" listStyleType="none" aria-busy="true">
            {ROWS.map((row) => (
                <chakra.li key={row} display="flex" alignItems="center" gap="3" p="3" aria-hidden="true">
                    <Skeleton boxSize="10" flex="none" rounded="full" />
                    <Box flex="1" minW="0">
                        <Skeleton shape="line" mt="0" />
                        <Skeleton shape="lineShort" />
                    </Box>
                </chakra.li>
            ))}
        </chakra.ul>
    );
};
