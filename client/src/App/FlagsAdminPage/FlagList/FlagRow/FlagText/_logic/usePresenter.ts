import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";
import { useState } from "react";
import type { ClearableInputProps } from "~/ui-kit/ClearableInput/ClearableInput";
import { useFeatureFlag } from "~/lib/featureFlags";
import { usePendingByName } from "~/stores/flagsAdminStore";
import { setFlag } from "~/tasks/flags/setFlag";

export type FlagTextProps = {
    name: FeatureFlagName;
};

type UsePresenterResult = {
    field: ClearableInputProps;
    save: {
        // On only while the field differs from the saved text.
        disabled: boolean;
        // The text is being saved: the button spins and takes no presses.
        loading: boolean;
        onClick: () => void;
    };
};

export const usePresenter = ({ name }: FlagTextProps): UsePresenterResult => {
    const saved = useFeatureFlag(name);
    const pending = usePendingByName(name);
    // What was typed and not saved yet; null while the field is not edited, so it shows the live value.
    const [draft, setDraft] = useState<string | null>(null);
    const savedText = typeof saved === "string" ? saved : "";
    const value = draft ?? savedText;
    const isSaving = pending !== undefined;
    const isChanged = value !== savedText;

    // A blank text is saved as is: the server keeps it as no text. Once saved, the field shows the live value again.
    // Enter sends an unchanged text no more than Save does; a second save while one runs is the task's to refuse.
    const save = async (): Promise<void> => {
        if (!isChanged) {
            return;
        }
        await setFlag({ name, value });
        setDraft(null);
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
            disabled: isSaving,
        },
        save: { disabled: !isChanged, loading: isSaving, onClick: () => void save() },
    };
};
