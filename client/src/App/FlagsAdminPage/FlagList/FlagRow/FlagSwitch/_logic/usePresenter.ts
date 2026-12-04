import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";
import type { SwitchProps } from "~/ui-kit/Switch/Switch";
import { useFeatureFlag } from "~/lib/featureFlags";
import { usePendingByName } from "~/stores/flagsAdminStore";
import type { SaveFlag } from "~/App/FlagsAdminPage/FlagList/FlagRow/types";

export type FlagSwitchProps = {
    name: FeatureFlagName;
    onSave: SaveFlag;
};

export const usePresenter = ({ name, onSave }: FlagSwitchProps): SwitchProps => {
    const saved = useFeatureFlag(name);
    const pending = usePendingByName(name);
    const value = pending === undefined ? saved : pending;

    return {
        checked: value === true,
        onChange: (checked) => void onSave({ name, value: checked }),
        loading: pending !== undefined,
        label: featureFlags[name].description,
    };
};
