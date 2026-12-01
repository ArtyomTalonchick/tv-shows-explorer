import { z } from "zod";
import type { FlagBase } from "./types";

export type ChoiceOptions = readonly [string, ...string[]];

// A flag that takes one of a fixed list of values, such as the design of the show cards.
export type ChoiceFlag<O extends ChoiceOptions> = FlagBase<
    "choice",
    O[number],
    z.ZodDefault<z.ZodEnum<{ [K in O[number]]: K }>>
> & {
    options: O;
};

export const choiceFlag = <const O extends ChoiceOptions>(
    options: O,
    defaultValue: O[number],
    description: string,
): ChoiceFlag<O> => {
    return { kind: "choice", options, defaultValue, description, schema: z.enum(options).default(defaultValue) };
};
