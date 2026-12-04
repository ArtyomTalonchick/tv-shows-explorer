import { chakra, type HTMLChakraProps } from "@chakra-ui/react";
import type { FC } from "react";
import { FlagCard } from "~/App/FlagsAdminPage/_components/FlagCard/FlagCard";
import { FlagHead } from "./FlagHead/FlagHead";
import { FlagReset } from "./FlagReset/FlagReset";
import { FlagSegments } from "./FlagSegments/FlagSegments";
import { FlagSwitch } from "./FlagSwitch/FlagSwitch";
import { FlagText } from "./FlagText/FlagText";
import {
    usePresenter,
    type FlagControlPlace,
    type FlagControlProps,
    type FlagKind,
    type FlagRowProps,
} from "./_logic/usePresenter";

// The control of each kind of flag.
const CONTROLS = {
    choice: FlagSegments,
    toggle: FlagSwitch,
    text: FlagText,
} satisfies Record<FlagKind, FC<FlagControlProps>>;

// On a phone a switch or segments and Reset take the two ends of the row; Save and Reset of a text flag sit together
// under its field.
const PLACE_STYLES = {
    side: { justifyContent: { base: "space-between", md: "flex-end" } },
    below: { justifyContent: "flex-start" },
} satisfies Record<FlagControlPlace, HTMLChakraProps<"div">>;

// .flag-row of design/v0.4: one flag of the registry, with the control of its kind and Reset to default.
export const FlagRow: FC<FlagRowProps> = (props) => {
    const { name, kind, control, controlProps } = usePresenter(props);
    const Control = CONTROLS[kind];

    return (
        <FlagCard control={control}>
            <FlagHead name={name} />
            <chakra.div
                display="flex"
                flexWrap={{ base: "wrap", md: "nowrap" }}
                alignItems="center"
                gap="3"
                {...PLACE_STYLES[control]}
            >
                <Control {...controlProps} />
                <FlagReset name={name} />
            </chakra.div>
        </FlagCard>
    );
};
