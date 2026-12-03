import { Box, chakra, Heading, Text, type HTMLChakraProps } from "@chakra-ui/react";
import type { FC } from "react";
import { usePresenter, type FlagBadge, type FlagHeadProps } from "./_logic/usePresenter";

export type { FlagHeadProps } from "./_logic/usePresenter";

// .flag-row__badge and .flag-row__badge--changed: a changed value is marked in the accent.
const BADGE_STYLES = {
    default: { bg: "bg.muted", color: "fg.muted" },
    changed: { bg: "accent.subtle", color: "accent.fg" },
} satisfies Record<FlagBadge, HTMLChakraProps<"span">>;

// .flag-row__head of design/v0.4: the name and the kind of the flag with a badge that says whether its value is the
// default, what it changes, and its default.
export const FlagHead: FC<FlagHeadProps> = (props) => {
    const { name, kind, description, defaultText, badge, badgeText } = usePresenter(props);

    return (
        <Box display="grid" gap="2" minW="0">
            <Text
                as="span"
                display="flex"
                alignItems="center"
                gap="3"
                color="fg.subtle"
                fontSize="xs"
                fontWeight="semibold"
                letterSpacing="eyebrow"
                textTransform="uppercase"
            >
                {name} · {kind}
                <chakra.span
                    px="2"
                    py="1"
                    rounded="full"
                    letterSpacing="normal"
                    textTransform="none"
                    {...BADGE_STYLES[badge]}
                >
                    {badgeText}
                </chakra.span>
            </Text>
            <Heading as="h3" fontSize="lg" fontWeight="bold" lineHeight="tight">
                {description}
            </Heading>
            <Text color="fg.subtle" fontSize="sm">
                Default: {defaultText}
            </Text>
        </Box>
    );
};
