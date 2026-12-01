import { z } from "zod";
import type { FlagBase } from "./types";

// A flag that holds a text or nothing, such as the banner shown to everyone.
export type TextFlag = FlagBase<
    "text",
    string | null,
    z.ZodDefault<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodTransform<string | null, string>>>>
>;

export const textFlag = (defaultValue: string | null, description: string): TextFlag => {
    // A text is trimmed and a blank one is read as none, so «no text» has one form, `null`.
    const schema = z
        .string()
        .trim()
        .transform((text) => (text === "" ? null : text))
        .nullable()
        .default(defaultValue);
    return { kind: "text", defaultValue, description, schema };
};
