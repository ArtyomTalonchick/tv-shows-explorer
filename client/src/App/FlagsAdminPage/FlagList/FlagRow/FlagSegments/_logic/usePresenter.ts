import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";
import type { SegmentedControlProps } from "~/ui-kit/SegmentedControl/SegmentedControl";
import { useFeatureFlag } from "~/lib/featureFlags";

export type FlagSegmentsProps = {
    name: FeatureFlagName;
};

export const usePresenter = ({ name }: FlagSegmentsProps): SegmentedControlProps => {
    const definition = featureFlags[name];
    const value = useFeatureFlag(name);

    return {
        options: definition.kind === "choice" ? definition.options : [],
        value: String(value),
        // Not saved yet: the change goes to the server with the save of the flags.
        onChange: () => undefined,
        label: definition.description,
    };
};
