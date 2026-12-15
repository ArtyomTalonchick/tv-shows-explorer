import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";
import { useFeatureFlag } from "~/lib/featureFlags";
import { useLoading } from "~/hooks/loading/useLoading";
import { usePendingByName } from "~/App/FlagsAdminPage/_stores/flagsAdminStore";
import { resetFlag } from "./resetFlag";

export type FlagResetProps = {
    name: FeatureFlagName;
};

type UsePresenterResult = {
    // Nothing to reset while the value is the default, and no press while a value of the flag is being saved.
    disabled: boolean;
    // Its own reset runs: Reset spins, in place of its label.
    loading: boolean;
    onClick: () => void;
};

export const usePresenter = ({ name }: FlagResetProps): UsePresenterResult => {
    const saved = useFeatureFlag(name);
    const pending = usePendingByName(name);
    const { isLoading, run: reset } = useLoading(resetFlag);

    return {
        disabled: pending !== undefined || saved === featureFlags[name].defaultValue,
        loading: isLoading,
        onClick: () => void reset(name),
    };
};
