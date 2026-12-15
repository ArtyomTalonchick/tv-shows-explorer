import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";
import { useState } from "react";
import type { ClearableInputProps } from "~/ui-kit/ClearableInput/ClearableInput";
import { useFeatureFlag } from "~/lib/featureFlags";
import { getShownFlagValue } from "~/utils/featureFlags/getShownFlagValue";
import { useLoading } from "~/hooks/loading/useLoading";
import { usePendingByName } from "~/App/FlagsAdminPage/_stores/flagsAdminStore";
import type { SaveFlag } from "~/App/FlagsAdminPage/FlagList/FlagRow/types";

export type FlagTextProps = {
    name: FeatureFlagName;
    onSave: SaveFlag;
};

type UsePresenterResult = {
    field: ClearableInputProps;
    save: {
        // On only while the field differs from the saved text, and no write of the flag runs.
        disabled: boolean;
        // Its own save runs: the button spins and takes no presses.
        loading: boolean;
        onClick: () => void;
    };
};

export const usePresenter = ({ name, onSave }: FlagTextProps): UsePresenterResult => {
    const saved = useFeatureFlag(name);
    const pending = usePendingByName(name);
    // What was typed and not saved yet; null while the field is not edited, so it shows the live value, or the value
    // being written (the default, on a reset).
    const [draft, setDraft] = useState<string | null>(null);
    // Its own save runs: Save spins. Another write of the flag (a reset) only turns the field and Save off.
    const { isLoading, run: saveText } = useLoading(onSave);
    const savedText = typeof saved === "string" ? saved : "";
    const shown = getShownFlagValue(saved, pending);
    const value = draft ?? (typeof shown === "string" ? shown : "");
    const isWriting = pending !== undefined;
    const isChanged = value !== savedText;

    // A blank text is saved as is: the server keeps it as no text. Once saved, the field shows the live value again;
    // a failed save keeps what was typed, to be saved again.
    // Enter sends an unchanged text no more than Save does; a second save while one runs is the task's to refuse.
    const save = async (): Promise<void> => {
        if (!isChanged) {
            return;
        }
        const isSaved = await saveText({ name, value });
        if (isSaved) {
            setDraft(null);
        }
    };

    return {
        field: {
            "aria-label": featureFlags[name].description,
            placeholder: "None",
            value,
            onChange: setDraft,
            onKeyDown: (event) => {
                if (event.key === "Enter") {
                    void save();
                }
            },
            disabled: isWriting,
        },
        save: { disabled: !isChanged || isWriting, loading: isLoading, onClick: () => void save() },
    };
};
