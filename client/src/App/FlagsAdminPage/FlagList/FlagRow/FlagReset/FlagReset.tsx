import { chakra } from "@chakra-ui/react";
import type { FC } from "react";
import { Icon } from "~/ui-kit/Icon/Icon";
import { usePresenter, type FlagResetProps } from "./_logic/usePresenter";

export type { FlagResetProps } from "./_logic/usePresenter";

// .flag-row__reset of design/v0.4: puts the flag back to its default; disabled while the value is the default.
export const FlagReset: FC<FlagResetProps> = (props) => {
    const { disabled, onClick } = usePresenter(props);

    return (
        <chakra.button
            type="button"
            disabled={disabled}
            onClick={onClick}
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
            _disabled={{ bg: "transparent", color: "fg.subtle", opacity: 0.5, cursor: "not-allowed" }}
        >
            <Icon name="rotate-ccw" boxSize="4" />
            Reset to default
        </chakra.button>
    );
};
