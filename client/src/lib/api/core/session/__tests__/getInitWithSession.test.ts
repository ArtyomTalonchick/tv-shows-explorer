import { configureApiSession } from "../configureApiSession";
import { getInitWithSession } from "../getInitWithSession";

const refreshSession = async (): Promise<void> => {};

describe("getInitWithSession", () => {
    it("puts the access token of the moment in Authorization and keeps the caller's headers", () => {
        configureApiSession({ getAccessToken: () => "access", refreshSession });

        const init = getInitWithSession({ method: "PUT", headers: { "X-Test": "yes" } });

        const headers = new Headers(init.headers);
        expect(init.method).toBe("PUT");
        expect(headers.get("Authorization")).toBe("Bearer access");
        expect(headers.get("X-Test")).toBe("yes");
    });

    it("leaves the request as it is with no token", () => {
        configureApiSession({ getAccessToken: () => null, refreshSession });
        const init = { method: "GET" };

        expect(getInitWithSession(init)).toBe(init);
    });
});
