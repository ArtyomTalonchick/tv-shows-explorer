import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";

type UsePresenterResult = {
    // Every flag of the registry: a new flag gets its row with no code of its own.
    names: FeatureFlagName[];
};

// `Object.keys` loses the names of the keys, so the list gets its type back.
const FLAG_NAMES = Object.keys(featureFlags) as FeatureFlagName[];

export const usePresenter = (): UsePresenterResult => {
    return { names: FLAG_NAMES };
};
