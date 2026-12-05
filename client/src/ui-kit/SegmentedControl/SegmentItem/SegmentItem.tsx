import { chakra, Spinner } from "@chakra-ui/react";
import type { FC } from "react";

type SegmentItemProps = {
    option: string;
    checked: boolean;
    disabled?: boolean;
    // A change to this value is on its way: a spinner in the colour of the text takes the place of the text, which keeps
    // its room, so the segment keeps its width.
    loading: boolean;
    onClick: () => void;
};

// .segments__item of design/library: one value of the segments, filled when it is the picked one.
export const SegmentItem: FC<SegmentItemProps> = ({ option, checked, disabled, loading, onClick }) => {
    return (
        <chakra.button
            type="button"
            role="radio"
            aria-checked={checked}
            disabled={disabled}
            aria-busy={loading}
            onClick={onClick}
            position="relative"
            px="4"
            py="2"
            border="0"
            rounded="full"
            bg="transparent"
            color="fg.muted"
            fontSize="sm"
            fontWeight="semibold"
            lineHeight="tight"
            whiteSpace="nowrap"
            cursor="pointer"
            css={{ "[aria-busy=true] > &": { cursor: "progress" } }}
            transition="background {durations.fast} {easings.standard}, color {durations.fast} {easings.standard}"
            focusVisibleRing="none"
            _focusVisible={{ outline: "3px solid", outlineColor: "accent.solid", outlineOffset: "3px" }}
            _hover={{ bg: "bg.muted", color: "fg" }}
            _checked={{
                bg: "fg",
                color: "bg",
                _hover: { bg: "fg", color: "bg" },
                // An off control still shows which segment is chosen, faded.
                _disabled: { bg: "fg", color: "bg", opacity: 0.5 },
            }}
            _disabled={{ bg: "transparent", color: "fg.subtle", cursor: "not-allowed" }}
        >
            {loading && (
                <Spinner
                    position="absolute"
                    inset="0"
                    m="auto"
                    boxSize="3"
                    borderWidth="2px"
                    borderColor="transparent"
                    borderTopColor="currentColor"
                    borderRightColor="currentColor"
                />
            )}
            <chakra.span css={{ "[aria-busy=true] > &": { opacity: 0 } }}>{option}</chakra.span>
        </chakra.button>
    );
};
