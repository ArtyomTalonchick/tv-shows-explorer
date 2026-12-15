import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";
import type { SegmentedControlProps } from "~/ui-kit/SegmentedControl/SegmentedControl";
import { useFeatureFlag } from "~/lib/featureFlags";
import { getShownFlagValue } from "~/utils/featureFlags/getShownFlagValue";
import { useLoading } from "~/hooks/loading/useLoading";
import { usePendingByName } from "~/App/FlagsAdminPage/_stores/flagsAdminStore";
import type { SaveFlag } from "~/App/FlagsAdminPage/FlagList/FlagRow/types";

export type FlagSegmentsProps = {
    name: FeatureFlagName;
    onSave: SaveFlag;
};

export const usePresenter = ({ name, onSave }: FlagSegmentsProps): SegmentedControlProps => {
    const definition = featureFlags[name];
    const saved = useFeatureFlag(name);
    const pending = usePendingByName(name);
    // The segments' own save runs: the chosen one spins. Another write of the flag (a reset) only turns them off.
    const { isLoading, run: save } = useLoading(onSave);
    const value = getShownFlagValue(saved, pending);

    return {
        options: definition.kind === "choice" ? definition.options : [],
        value: String(value),
        onChange: (option) => void save({ name, value: option }),
        loading: isLoading,
        disabled: pending !== undefined && !isLoading,
        label: definition.description,
    };
};
