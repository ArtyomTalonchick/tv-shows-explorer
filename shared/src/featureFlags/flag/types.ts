import type { z } from "zod";

// What every kind of flag has: its kind, its default, what it changes, and the schema of its value, which gives the
// default to a missing value.
export type FlagBase<Kind extends string, Value, Schema extends z.ZodType<Value>> = {
    kind: Kind;
    defaultValue: Value;
    description: string;
    schema: Schema;
};
