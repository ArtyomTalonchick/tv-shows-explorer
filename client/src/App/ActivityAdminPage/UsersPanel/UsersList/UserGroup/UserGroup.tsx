import { Box, chakra, Text } from "@chakra-ui/react";
import type { FC, ReactNode } from "react";

type UserGroupProps = {
    label: string;
    children: ReactNode;
};

// .user-list of design/library with its __label: the rows of one group, the anonymous visitors or the users.
export const UserGroup: FC<UserGroupProps> = ({ label, children }) => {
    return (
        <Box>
            <Text
                px="3"
                pt="2"
                pb="1"
                color="fg.subtle"
                fontSize="xs"
                fontWeight="semibold"
                letterSpacing="eyebrow"
                textTransform="uppercase"
            >
                {label}
            </Text>
            <chakra.ul display="grid" gridTemplateColumns="minmax(0, 1fr)" gap="1" listStyleType="none">
                {children}
            </chakra.ul>
        </Box>
    );
};
