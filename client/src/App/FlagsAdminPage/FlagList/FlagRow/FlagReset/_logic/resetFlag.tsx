import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";
import { showToast } from "~/ui-kit/toast/showToast";
import { deleteFlag } from "./_tasks/deleteFlag";

// A press of Reset to default. The control shows the saved value again if the reset fails, and a toast says what to do,
// with Retry that resets again.
export const resetFlag = async (name: FeatureFlagName): Promise<void> => {
    try {
        await deleteFlag(name);
    } catch {
        showToast({
            icon: "alert",
            tone: "accent",
            urgent: true,
            text: (
                <>
                    Couldn’t reset <b>{featureFlags[name].description}</b>. Check your connection and try again.
                </>
            ),
            action: { label: "Retry", onClick: () => void resetFlag(name) },
        });
    }
};
