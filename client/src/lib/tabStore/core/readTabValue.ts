import type { z } from "zod";

// The value kept in the browser's session storage of the tab under `key`, as `schema` reads it, or `fallback` when
// nothing is kept there, the kept text is not JSON, `schema` refuses it, or the browser denies the storage. The tab
// keeps a value while it is open, a reload included.
export const readTabValue = <S extends z.ZodType>(key: string, schema: S, fallback: z.output<S>): z.output<S> => {
    try {
        const stored = schema.safeParse(JSON.parse(sessionStorage.getItem(key) ?? "null"));
        return stored.success ? stored.data : fallback;
    } catch {
        return fallback;
    }
};
