import { z } from "zod";
import { wholeNumberTextSchema } from "../primitives/wholeNumberTextSchema";

// What `GET /api/shows` is asked, `?q=<query>&genre=<genre>&page=<page>&perPage=<perPage>`, read as a `ShowsQuery`.
// The query is trimmed and not empty; no genre, or an empty one, means all the shows; pages count from 1, and none
// means the first; a page holds `perPage` shows, 3 when it is left out.
export const showsQuerySchema = z
    .object({
        q: z.string().trim().min(1),
        genre: z
            .string()
            .optional()
            .transform((genre): string | null => (genre === undefined || genre === "" ? null : genre)),
        page: wholeNumberTextSchema.default(1),
        perPage: wholeNumberTextSchema.default(3),
    })
    .transform(({ q, genre, page, perPage }) => ({ query: q, genre, page, perPage }));

export type ShowsQuery = z.output<typeof showsQuerySchema>;
