import { createHash } from "node:crypto";

// The SHA-256 hash of a text: the tokens are compared as hashes of one length, so neither the time of the answer nor
// its length tells how much of the token matched.
export const digest = (text: string): Buffer => {
    return createHash("sha256").update(text).digest();
};
