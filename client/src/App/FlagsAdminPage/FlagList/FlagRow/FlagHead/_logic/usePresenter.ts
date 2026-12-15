import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";
import { useFeatureFlag } from "~/lib/featureFlags";
import { formatFlagDefault } from "./_utils/formatFlagDefault";

export type FlagHeadProps = {
    name: FeatureFlagName;
};

// Whether the value the server holds is the default; the badge says it.
export type FlagBadge = "default" | "changed";

type UsePresenterResult = {
    name: FeatureFlagName;
    kind: string;
    // What the flag changes, from the registry.
    description: string;
    defaultText: string;
    badge: FlagBadge;
    badgeText: string;
};

export const usePresenter = ({ name }: FlagHeadProps): UsePresenterResult => {
    const definition = featureFlags[name];
    const value = useFeatureFlag(name);
    const isChanged = value !== definition.defaultValue;

    return {
        name,
        kind: definition.kind,
        description: definition.description,
        defaultText: formatFlagDefault(definition.defaultValue),
        badge: isChanged ? "changed" : "default",
        badgeText: isChanged ? "Changed" : "Default",
    };
};
