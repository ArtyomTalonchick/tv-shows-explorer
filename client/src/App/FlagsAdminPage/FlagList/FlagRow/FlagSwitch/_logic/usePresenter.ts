import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";
import type { SwitchProps } from "~/ui-kit/Switch/Switch";
import { useFeatureFlag } from "~/lib/featureFlags";
import { getShownFlagValue } from "~/utils/featureFlags/getShownFlagValue";
import { useLoading } from "~/hooks/loading/useLoading";
import { usePendingByName } from "~/App/FlagsAdminPage/_stores/flagsAdminStore";
import type { SaveFlag } from "~/App/FlagsAdminPage/FlagList/FlagRow/types";

export type FlagSwitchProps = {
    name: FeatureFlagName;
    onSave: SaveFlag;
};

export const usePresenter = ({ name, onSave }: FlagSwitchProps): SwitchProps => {
    const saved = useFeatureFlag(name);
    const pending = usePendingByName(name);
    // The switch's own save runs: it spins. Another write of the flag (a reset) only turns it off.
    const { isLoading, run: save } = useLoading(onSave);
    const value = getShownFlagValue(saved, pending);

    return {
        checked: value === true,
        onChange: (checked) => void save({ name, value: checked }),
        loading: isLoading,
        disabled: pending !== undefined && !isLoading,
        label: featureFlags[name].description,
    };
};
