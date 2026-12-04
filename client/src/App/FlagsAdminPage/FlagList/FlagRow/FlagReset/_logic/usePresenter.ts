import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";
import { useFeatureFlag } from "~/lib/featureFlags";
import { usePendingByName } from "~/stores/flagsAdminStore";

export type FlagResetProps = {
    name: FeatureFlagName;
};

type UsePresenterResult = {
    // Nothing to reset while the value is the default, and no press while a value of the flag is being saved.
    disabled: boolean;
};

export const usePresenter = ({ name }: FlagResetProps): UsePresenterResult => {
    const saved = useFeatureFlag(name);
    const pending = usePendingByName(name);

    return { disabled: pending !== undefined || saved === featureFlags[name].defaultValue };
};
