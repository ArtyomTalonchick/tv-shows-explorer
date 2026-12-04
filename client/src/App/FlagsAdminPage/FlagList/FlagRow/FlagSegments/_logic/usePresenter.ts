import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";
import type { SegmentedControlProps } from "~/ui-kit/SegmentedControl/SegmentedControl";
import { useFeatureFlag } from "~/lib/featureFlags";
import { usePendingByName } from "~/stores/flagsAdminStore";
import type { SaveFlag } from "~/App/FlagsAdminPage/FlagList/FlagRow/types";

export type FlagSegmentsProps = {
    name: FeatureFlagName;
    onSave: SaveFlag;
};

export const usePresenter = ({ name, onSave }: FlagSegmentsProps): SegmentedControlProps => {
    const definition = featureFlags[name];
    const saved = useFeatureFlag(name);
    const pending = usePendingByName(name);
    const value = pending === undefined ? saved : pending;

    return {
        options: definition.kind === "choice" ? definition.options : [],
        value: String(value),
        onChange: (option) => void onSave({ name, value: option }),
        loading: pending !== undefined,
        label: definition.description,
    };
};
