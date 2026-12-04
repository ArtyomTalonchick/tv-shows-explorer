import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";
import type { SegmentedControlProps } from "~/ui-kit/SegmentedControl/SegmentedControl";
import { useFeatureFlag } from "~/lib/featureFlags";
import { usePendingByName } from "~/stores/flagsAdminStore";
import { setFlag } from "~/tasks/flags/setFlag";

export type FlagSegmentsProps = {
    name: FeatureFlagName;
};

export const usePresenter = ({ name }: FlagSegmentsProps): SegmentedControlProps => {
    const definition = featureFlags[name];
    const saved = useFeatureFlag(name);
    const pending = usePendingByName(name);
    const value = pending === undefined ? saved : pending;

    return {
        options: definition.kind === "choice" ? definition.options : [],
        value: String(value),
        onChange: (option) => void setFlag({ name, value: option }),
        loading: pending !== undefined,
        label: definition.description,
    };
};
