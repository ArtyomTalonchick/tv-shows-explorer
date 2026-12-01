import { z } from "zod";
import type { FlagBase } from "./types";

// A flag that is on or off, such as whether new accounts can be created.
export type ToggleFlag = FlagBase<"toggle", boolean, z.ZodDefault<z.ZodBoolean>>;

export const toggleFlag = (defaultValue: boolean, description: string): ToggleFlag => {
    return { kind: "toggle", defaultValue, description, schema: z.boolean().default(defaultValue) };
};
