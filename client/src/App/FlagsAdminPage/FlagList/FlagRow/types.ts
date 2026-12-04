import type { FeatureFlagName } from "@tv-shows-explorer/shared";
import type { FlagChange } from "./_logic/_tasks/setFlag";

// The way a control of the flags admin page saves its flag: it resolves to whether the value was saved, and shows a
// failure itself.
export type SaveFlag = <N extends FeatureFlagName>(change: FlagChange<N>) => Promise<boolean>;
