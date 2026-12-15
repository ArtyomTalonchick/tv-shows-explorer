// The default of a flag as the admin page writes it: a toggle as «on» or «off», no text as «none», a choice as it is.
export const formatFlagDefault = (value: string | boolean | null): string => {
    if (value === true) {
        return "on";
    }
    if (value === false) {
        return "off";
    }
    return value ?? "none";
};
