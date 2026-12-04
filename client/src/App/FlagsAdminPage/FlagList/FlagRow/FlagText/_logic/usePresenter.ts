import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";
import { useState } from "react";
import type { ClearableInputProps } from "~/ui-kit/ClearableInput/ClearableInput";
import { useFeatureFlag } from "~/lib/featureFlags";

export type FlagTextProps = {
    name: FeatureFlagName;
};

type UsePresenterResult = {
    field: ClearableInputProps;
    save: {
        // On only while the field differs from the saved text.
        disabled: boolean;
        onClick: () => void;
    };
};

export const usePresenter = ({ name }: FlagTextProps): UsePresenterResult => {
    const saved = useFeatureFlag(name);
    // What was typed and not saved yet; null while the field is not edited, so it shows the live value.
    const [draft, setDraft] = useState<string | null>(null);
    const savedText = typeof saved === "string" ? saved : "";
    const value = draft ?? savedText;

    return {
        field: {
            "aria-label": featureFlags[name].description,
            placeholder: "None",
            value,
            onChange: setDraft,
        },
        save: { disabled: value === savedText, onClick: () => undefined },
    };
};
