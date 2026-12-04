import { chakra } from "@chakra-ui/react";
import type { FC } from "react";
import { FlagCard } from "~/App/FlagsAdminPage/_components/FlagCard/FlagCard";
import { FlagHead } from "./FlagHead/FlagHead";
import { FlagSegments } from "./FlagSegments/FlagSegments";
import { FlagSwitch } from "./FlagSwitch/FlagSwitch";
import { FlagText } from "./FlagText/FlagText";
import { usePresenter, type FlagControlProps, type FlagKind, type FlagRowProps } from "./_logic/usePresenter";

// The control of each kind of flag.
const CONTROLS = {
    choice: FlagSegments,
    toggle: FlagSwitch,
    text: FlagText,
} satisfies Record<FlagKind, FC<FlagControlProps>>;

// .flag-row of design/v0.4: one flag of the registry, with the control of its kind.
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
                justifyContent={{ base: "space-between", md: "flex-end" }}
                gap="3"
            >
                <Control {...controlProps} />
            </chakra.div>
        </FlagCard>
    );
};
