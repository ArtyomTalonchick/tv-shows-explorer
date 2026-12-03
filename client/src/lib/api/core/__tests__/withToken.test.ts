import { withToken } from "../withToken";

describe("withToken", () => {
    it("puts the access token in Authorization and keeps the caller's headers", () => {
        const init = withToken({ method: "PUT", headers: { "X-Test": "yes" } }, "access");

        const headers = new Headers(init.headers);
        expect(init.method).toBe("PUT");
        expect(headers.get("Authorization")).toBe("Bearer access");
        expect(headers.get("X-Test")).toBe("yes");
    });

    it("leaves the request as it is with no token", () => {
        const init = { method: "GET" };

        expect(withToken(init, null)).toBe(init);
    });
});
