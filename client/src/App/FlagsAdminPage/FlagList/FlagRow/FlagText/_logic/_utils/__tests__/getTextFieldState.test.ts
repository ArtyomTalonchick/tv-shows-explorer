import { getTextFieldState } from "../getTextFieldState";

describe("getTextFieldState", () => {
    it("shows the live text, unchanged, while nothing is typed or written", () => {
        expect(getTextFieldState({ saved: "Maintenance", pending: undefined, draft: null })).toEqual({
            value: "Maintenance",
            isWriting: false,
            isChanged: false,
        });
    });

    it("shows no text as an empty field", () => {
        expect(getTextFieldState({ saved: null, pending: undefined, draft: null }).value).toBe("");
    });

    it("shows the draft, changed while it differs from the saved text", () => {
        expect(getTextFieldState({ saved: "Maintenance", pending: undefined, draft: "Sunday" }).isChanged).toBe(true);
        expect(getTextFieldState({ saved: "Maintenance", pending: undefined, draft: "Maintenance" }).isChanged).toBe(
            false,
        );
    });

    it("shows the value being written, a reset to no text among them", () => {
        expect(getTextFieldState({ saved: "Maintenance", pending: null, draft: null })).toEqual({
            value: "",
            isWriting: true,
            isChanged: true,
        });
    });
});
