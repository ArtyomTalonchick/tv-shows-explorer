import { getShownFlagValue } from "../getShownFlagValue";

describe("getShownFlagValue", () => {
    it("shows the saved value while no write runs", () => {
        expect(getShownFlagValue("Maintenance", undefined)).toBe("Maintenance");
    });

    it("shows the value being written, null among them", () => {
        expect(getShownFlagValue<string | null>("Maintenance", "Sunday")).toBe("Sunday");
        expect(getShownFlagValue<string | null>("Maintenance", null)).toBeNull();
    });
});
