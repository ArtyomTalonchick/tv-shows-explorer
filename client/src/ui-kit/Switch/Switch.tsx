import { chakra, Spinner, type HTMLChakraProps } from "@chakra-ui/react";
import type { FC } from "react";
import { usePresenter, type SwitchProps, type SwitchThumb } from "./_logic/usePresenter";

export type { SwitchProps } from "./_logic/usePresenter";

// The thumb is a dot at the end its state is, or the place of a spinner in the colour of the dot while a change is on its way.
const THUMB_STYLES = {
    still: { bg: "fg.muted", _groupChecked: { transform: "translateX({spacing.4})", bg: "accent.contrast" } },
    loading: {
        bg: "transparent",
        color: "fg.muted",
        _groupChecked: { transform: "translateX({spacing.4})", color: "accent.contrast" },
    },
} satisfies Record<SwitchThumb, HTMLChakraProps<"span">>;

// .switch of design/library: a track with a thumb that slides to the end and fills when on, and On / Off beside it.
export const Switch: FC<SwitchProps> = (props) => {
    const { checked, label, disabled, loading, thumb, stateText, handleClick } = usePresenter(props);

    return (
        <chakra.button
            type="button"
            role="switch"
            aria-checked={checked}
            aria-label={label}
            aria-busy={loading}
            disabled={disabled}
            onClick={handleClick}
            className="group"
            display="inline-flex"
            alignItems="center"
            gap="3"
            p="0"
            border="0"
            rounded="full"
            bg="none"
            color="fg.muted"
            fontSize="sm"
            fontWeight="semibold"
            cursor="pointer"
            focusVisibleRing="none"
            _focusVisible={{ outline: "3px solid", outlineColor: "accent.solid", outlineOffset: "3px" }}
            _checked={{ color: "fg" }}
            css={{ "&[aria-busy=true]": { cursor: "progress" } }}
            _disabled={{ opacity: 0.5, cursor: "not-allowed" }}
        >
            <chakra.span
                display="flex"
                alignItems="center"
                flex="none"
                w="10"
                h="6"
                px="calc({spacing.1} - 1px)"
                borderWidth="1px"
                borderColor="border"
                rounded="full"
                bg="bg.muted"
                transition="background {durations.fast} {easings.standard}, border-color {durations.fast} {easings.standard}"
                _groupHover={{ borderColor: "fg.subtle" }}
                _groupChecked={{
                    borderColor: "accent.solid",
                    bg: "accent.solid",
                    _groupHover: { borderColor: "accent.hover", bg: "accent.hover" },
                }}
            >
                <chakra.span
                    display="flex"
                    w="4"
                    h="4"
                    rounded="full"
                    transition="transform {durations.fast} {easings.standard}, background {durations.fast} {easings.standard}"
                    {...THUMB_STYLES[thumb]}
                >
                    {loading && (
                        <Spinner
                            boxSize="full"
                            borderWidth="2px"
                            borderColor="transparent"
                            borderTopColor="currentColor"
                            borderRightColor="currentColor"
                        />
                    )}
                </chakra.span>
            </chakra.span>
            {stateText}
        </chakra.button>
    );
};
