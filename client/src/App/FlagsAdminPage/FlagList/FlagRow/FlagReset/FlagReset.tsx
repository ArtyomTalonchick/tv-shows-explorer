import { chakra, Spinner } from "@chakra-ui/react";
import type { FC } from "react";
import { Icon } from "~/ui-kit/Icon/Icon";
import { usePresenter, type FlagResetProps } from "./_logic/usePresenter";

export type { FlagResetProps } from "./_logic/usePresenter";

// .flag-row__reset of design/v0.4: puts the flag back to its default; disabled while the value is the default.
export const FlagReset: FC<FlagResetProps> = (props) => {
    const { disabled, loading, onClick } = usePresenter(props);

    return (
        <chakra.button
            type="button"
            disabled={disabled}
            aria-busy={loading}
            onClick={onClick}
            position="relative"
            display="inline-flex"
            alignItems="center"
            gap="2"
            p="2"
            rounded="sm"
            bg="transparent"
            color="fg.muted"
            fontSize="sm"
            fontWeight="semibold"
            whiteSpace="nowrap"
            cursor="pointer"
            transitionProperty="background, color"
            transitionDuration="fast"
            transitionTimingFunction="standard"
            _hover={{ bg: "bg.muted", color: "fg" }}
            // A reset on its way keeps the look of the button, with a spinner in place of its label.
            css={{
                "&:disabled:not([aria-busy=true])": {
                    bg: "transparent",
                    color: "fg.subtle",
                    opacity: 0.5,
                    cursor: "not-allowed",
                },
                "&[aria-busy=true]": { cursor: "progress" },
            }}
        >
            {loading && (
                <Spinner
                    position="absolute"
                    inset="0"
                    m="auto"
                    boxSize="4"
                    borderWidth="2px"
                    borderColor="transparent"
                    borderTopColor="currentColor"
                    borderRightColor="currentColor"
                />
            )}
            {/* The label keeps its room under the spinner, so the row does not move. */}
            <chakra.span
                display="inline-flex"
                alignItems="center"
                gap="2"
                css={{ "[aria-busy=true] > &": { opacity: 0 } }}
            >
                <Icon name="rotate-ccw" boxSize="4" />
                Reset to default
            </chakra.span>
        </chakra.button>
    );
};
