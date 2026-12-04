import { chakra } from "@chakra-ui/react";
import type { FC } from "react";

type SegmentItemProps = {
    option: string;
    checked: boolean;
    disabled?: boolean;
    onClick: () => void;
};

// .segments__item of design/library: one value of the segments, filled when it is the picked one.
export const SegmentItem: FC<SegmentItemProps> = ({ option, checked, disabled, onClick }) => {
    return (
        <chakra.button
            type="button"
            role="radio"
            aria-checked={checked}
            disabled={disabled}
            onClick={onClick}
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
            transition="background {durations.fast} {easings.standard}, color {durations.fast} {easings.standard}"
            focusVisibleRing="none"
            _focusVisible={{ outline: "3px solid", outlineColor: "accent.solid", outlineOffset: "3px" }}
            _hover={{ bg: "bg.muted", color: "fg" }}
            _checked={{ bg: "fg", color: "bg", _hover: { bg: "fg", color: "bg" } }}
            _disabled={{ bg: "transparent", color: "fg.subtle", cursor: "not-allowed" }}
        >
            {option}
        </chakra.button>
    );
};
