import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";
import type { SaveFlag } from "~/App/FlagsAdminPage/FlagList/FlagRow/types";
import { saveFlag } from "./saveFlag";

export type FlagRowProps = {
    name: FeatureFlagName;
};

// The props of the control of every kind: its flag, and how it saves it.
export type FlagControlProps = FlagRowProps & {
    onSave: SaveFlag;
};

// The kind of a flag picks its control.
export type FlagKind = (typeof featureFlags)[FeatureFlagName]["kind"];

type UsePresenterResult = FlagRowProps & {
    kind: FlagKind;
    // A text field takes the whole width, below the head; a switch or segments sit beside it.
    control: "side" | "below";
    controlProps: FlagControlProps;
};

export const usePresenter = ({ name }: FlagRowProps): UsePresenterResult => {
    const { kind } = featureFlags[name];

    return { name, kind, control: kind === "text" ? "below" : "side", controlProps: { name, onSave: saveFlag } };
};
