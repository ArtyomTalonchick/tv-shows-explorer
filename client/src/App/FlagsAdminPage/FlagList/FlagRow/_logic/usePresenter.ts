import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";

export type FlagRowProps = {
    name: FeatureFlagName;
};

// The kind of a flag picks its control.
export type FlagKind = (typeof featureFlags)[FeatureFlagName]["kind"];

type UsePresenterResult = FlagRowProps & {
    kind: FlagKind;
    // A text field takes the whole width, below the head; a switch or segments sit beside it.
    control: "side" | "below";
};

export const usePresenter = ({ name }: FlagRowProps): UsePresenterResult => {
    const { kind } = featureFlags[name];

    return { name, kind, control: kind === "text" ? "below" : "side" };
};
