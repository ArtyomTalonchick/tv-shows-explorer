import type { FeatureFlagName, FeatureFlags } from "@tv-shows-explorer/shared";
import { getShownFlagValue } from "~/utils/featureFlags/getShownFlagValue";

type FlagValue = FeatureFlags[FeatureFlagName];

type GetTextFieldStateParams = {
    saved: FlagValue;
    // The value being written; undefined while no write of the flag runs.
    pending: FlagValue | undefined;
    // What was typed and not saved yet; null while the field is not edited.
    draft: string | null;
};

type TextFieldState = {
    // What the field holds: the draft, else the value being written (the default, on a reset), else the live one.
    value: string;
    // A write of the flag runs: the field and Save are off.
    isWriting: boolean;
    // The field differs from the saved text: Save is on.
    isChanged: boolean;
};

// No text, or a value that is not one, shows as an empty field.
const toText = (value: FlagValue): string => (typeof value === "string" ? value : "");

export const getTextFieldState = ({ saved, pending, draft }: GetTextFieldStateParams): TextFieldState => {
    const value = draft ?? toText(getShownFlagValue(saved, pending));
    return { value, isWriting: pending !== undefined, isChanged: value !== toText(saved) };
};
