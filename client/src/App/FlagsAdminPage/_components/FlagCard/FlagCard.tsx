import { chakra, type HTMLChakraProps } from "@chakra-ui/react";
import type { FC, ReactNode } from "react";

type FlagCardProps = {
    children: ReactNode;
    // Where the control sits: beside the head from md, or always below it (.flag-row--text).
    control: "side" | "below";
};

type Control = FlagCardProps["control"];

const CONTROL_STYLES = {
    side: { gridTemplateColumns: { base: "minmax(0, 1fr)", md: "minmax(0, 1fr) auto" } },
    below: { gridTemplateColumns: "minmax(0, 1fr)" },
} satisfies Record<Control, HTMLChakraProps<"li">>;

// The frame of .flag-row of design/v0.4: a row of the flags list and its skeleton.
export const FlagCard: FC<FlagCardProps> = ({ children, control }) => {
    return (
        <chakra.li
            display="grid"
            alignItems="center"
            columnGap="8"
            rowGap="4"
            p={{ base: "4", md: "6" }}
            borderWidth="1px"
            borderColor="border"
            rounded="lg"
            bg="bg.subtle"
            {...CONTROL_STYLES[control]}
        >
            {children}
        </chakra.li>
    );
};
