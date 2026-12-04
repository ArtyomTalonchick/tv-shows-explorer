import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";
import type { SwitchProps } from "~/ui-kit/Switch/Switch";
import { useFeatureFlag } from "~/lib/featureFlags";

export type FlagSwitchProps = {
    name: FeatureFlagName;
};

export const usePresenter = ({ name }: FlagSwitchProps): SwitchProps => {
    const value = useFeatureFlag(name);

    return {
        checked: value === true,
        // Not saved yet: the change goes to the server with the save of the flags.
        onChange: () => undefined,
        label: featureFlags[name].description,
    };
};
