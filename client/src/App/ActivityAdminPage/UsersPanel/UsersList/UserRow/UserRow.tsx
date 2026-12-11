import { Box, chakra, Text, type BoxProps } from "@chakra-ui/react";
import type { FC } from "react";
import { Link as RouterLink } from "react-router";
import { Icon } from "~/ui-kit/Icon/Icon";
import { usePresenter, type UserAvatar, type UserRowProps } from "./_logic/usePresenter";

export type { UserRowProps } from "./_logic/usePresenter";

// A user's avatar is the inverted initial; the anonymous group's is the users icon on the page's colour.
const AVATAR_STYLES = {
    user: { bg: "fg", color: "bg" },
    anonymous: { bg: "bg", color: "fg.muted", borderWidth: "1px", borderColor: "border" },
} satisfies Record<UserAvatar, BoxProps>;

// .user-row of design/library: the avatar, the name, the number of events and the last activity; a link to the history,
// the chosen one marked by a bar on its left.
export const UserRow: FC<UserRowProps> = (props) => {
    const { avatar, initial, name, meta, to, ariaCurrent } = usePresenter(props);

    return (
        <chakra.li>
            <chakra.a
                asChild
                position="relative"
                display="flex"
                alignItems="center"
                gap="3"
                p="3"
                rounded="md"
                color="inherit"
                textDecoration="none"
                transition="background {durations.fast} {easings.standard}"
                focusVisibleRing="outside"
                focusRingColor="accent.solid"
                _hover={{ bg: "bg.muted" }}
                css={{
                    "&[aria-current=true]": { bg: "bg.muted" },
                    "&[aria-current=true]::before": {
                        content: '""',
                        position: "absolute",
                        top: "3",
                        bottom: "3",
                        left: "0",
                        width: "3px",
                        rounded: "full",
                        bg: "accent.solid",
                    },
                }}
            >
                <RouterLink to={to} aria-current={ariaCurrent}>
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
                </RouterLink>
            </chakra.a>
        </chakra.li>
    );
};
