import { Flex, Text } from "@chakra-ui/react";
import type { FC } from "react";
import { Icon } from "~/ui-kit/Icon/Icon";
import { usePresenter } from "./_logic/usePresenter";

// .banner of design/v0.4: the text of the announcement flag across the top of every page, above its header; it
// scrolls away with the page and has no close button: the flag takes it down. The text is shown as text, never as
// markup. Named for the view transitions, so it stays in place while the page under it changes.
export const AnnouncementBanner: FC = () => {
    const text = usePresenter();

    if (!text) {
        return null;
    }
    return (
        <Flex
            role="status"
            alignItems="center"
            justifyContent={{ base: "flex-start", md: "center" }}
            gap="3"
            py="3"
            px={{ base: "4", md: "12" }}
            borderBottomWidth="1px"
            borderColor="border"
            bg="accent.subtle"
            color="fg"
            fontSize="sm"
            fontWeight="medium"
            lineHeight="normal"
            css={{ viewTransitionName: "announcement" }}
        >
            <Icon name="megaphone" boxSize="4" flexShrink="0" color="accent.fg" />
            <Text maxW="hero" overflowWrap="anywhere">
                {text}
            </Text>
        </Flex>
    );
};
