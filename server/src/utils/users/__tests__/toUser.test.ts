import { toUser } from "../toUser";

describe("toUser", () => {
    it("keeps only the id and the email of a stored user", () => {
        const stored = { id: "u1", email: "ann@example.com", passwordHash: "hash", createdAt: 1 };
        expect(toUser(stored)).toEqual({ id: "u1", email: "ann@example.com" });
    });
});
