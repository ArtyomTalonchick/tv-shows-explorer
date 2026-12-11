import { Box, chakra, Text, type BoxProps } from "@chakra-ui/react";
import type { FC } from "react";
import { Icon } from "~/ui-kit/Icon/Icon";
import { usePresenter, type UserAvatar, type UserRowProps } from "./_logic/usePresenter";

export type { UserRowProps } from "./_logic/usePresenter";

// A user's avatar is the inverted initial; the anonymous group's is the users icon on the page's colour.
const AVATAR_STYLES = {
    user: { bg: "fg", color: "bg" },
    anonymous: { bg: "bg", color: "fg.muted", borderWidth: "1px", borderColor: "border" },
} satisfies Record<UserAvatar, BoxProps>;

// .user-row of design/library: the avatar, the name, the number of events and the last activity.
export const UserRow: FC<UserRowProps> = (props) => {
    const { avatar, initial, name, meta } = usePresenter(props);

    return (
        <chakra.li display="flex" alignItems="center" gap="3" p="3" rounded="md">
            <Box
                display="grid"
                placeItems="center"
                boxSize="10"
                flex="none"
                rounded="full"
                fontSize="sm"
                fontWeight="extrabold"
                textTransform="uppercase"
                aria-hidden="true"
                {...AVATAR_STYLES[avatar]}
            >
                {avatar === "anonymous" ? <Icon name="users" boxSize="5" /> : initial}
            </Box>
            <Box flex="1" minW="0">
                <Text fontWeight="bold" lineHeight="tight" truncate>
                    {name}
                </Text>
                <Text mt="1" color="fg.muted" fontSize="sm" truncate>
                    {meta}
                </Text>
            </Box>
        </chakra.li>
    );
};
