import { featureFlags } from "@tv-shows-explorer/shared";
import { showToast } from "~/ui-kit/toast/showToast";
import { setFlag } from "~/tasks/flags/setFlag";
import type { SaveFlag } from "~/App/FlagsAdminPage/FlagList/FlagRow/types";

// A change of a flag on its control: the row hands it to the control of every kind. The control shows the saved value again
// if the save fails, and a toast says what to do, with Retry that sends the same value again. Resolves to whether
// the value was saved, for a control that keeps what was typed until then.
export const saveFlag: SaveFlag = async ({ name, value }) => {
    try {
        await setFlag({ name, value });
        return true;
    } catch {
        showToast({
            icon: "alert",
            tone: "accent",
            urgent: true,
            text: (
                <>
                    Couldn’t save <b>{featureFlags[name].description}</b>. Check your connection and try again.
                </>
            ),
            action: { label: "Retry", onClick: () => void saveFlag({ name, value }) },
        });
        return false;
    }
};
