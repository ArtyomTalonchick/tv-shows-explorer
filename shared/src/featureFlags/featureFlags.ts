import { choiceFlag } from "./flag/choiceFlag";
import { textFlag } from "./flag/textFlag";
import { toggleFlag } from "./flag/toggleFlag";

// Every feature flag of the app: adding a flag is one line here. The schema of the values and their types come from
// this list.
export const featureFlags = {
    showCard: choiceFlag(["poster", "backdrop"], "poster", "Design of the show cards"),
    signUp: toggleFlag(true, "New accounts can be created"),
    announcement: textFlag(null, "Banner shown to everyone"),
};

export type FeatureFlagName = keyof typeof featureFlags;
