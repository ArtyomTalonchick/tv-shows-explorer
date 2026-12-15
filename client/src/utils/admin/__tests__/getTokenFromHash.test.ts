import { getTokenFromHash } from "../getTokenFromHash";

describe("getTokenFromHash", () => {
    it.each([
        ["#token=secret", "secret"],
        ["#token=a%2Bb", "a+b"],
        ["", ""],
        ["#other=1", ""],
    ])("reads %j as %j", (hash, token) => {
        expect(getTokenFromHash(hash)).toBe(token);
    });
});
