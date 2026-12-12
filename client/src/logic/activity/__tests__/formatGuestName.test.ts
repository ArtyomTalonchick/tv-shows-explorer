import { formatGuestName } from "../formatGuestName";

describe("formatGuestName", () => {
    it("names a guest by the start of their id", () => {
        expect(formatGuestName("9f3a6c1e-8b4d-4e2a-9c7f-1a2b3c4d5e6f")).toBe("Visitor 9f3a");
    });
});
