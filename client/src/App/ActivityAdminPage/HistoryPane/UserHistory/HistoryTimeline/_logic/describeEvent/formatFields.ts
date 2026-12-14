// A value of a field as it is: a text with no quotes, anything else as JSON.
const formatValue = (value: unknown): string => {
    if (typeof value === "string") {
        return value;
    }
    return JSON.stringify(value);
};

// The fields given, each with its value: «genre: Drama, page: 2»; null when none is given.
export const formatFields = (fields: Record<string, unknown>): string | null => {
    const given = Object.entries(fields).filter(([, value]) => value !== undefined);
    if (given.length === 0) {
        return null;
    }
    return given.map(([name, value]) => `${name}: ${formatValue(value)}`).join(", ");
};
