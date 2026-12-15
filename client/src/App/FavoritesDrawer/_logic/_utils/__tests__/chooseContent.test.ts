import { chooseContent } from "../chooseContent";

describe("chooseContent", () => {
    it.each([
        { isSignedIn: false, count: 2, removedCount: 0, content: "guest" },
        { isSignedIn: true, count: 0, removedCount: 0, content: "empty" },
        { isSignedIn: true, count: 0, removedCount: 1, content: "list" },
        { isSignedIn: true, count: 2, removedCount: 0, content: "list" },
    ] as const)("shows $content", ({ content, ...params }) => {
        expect(chooseContent(params)).toBe(content);
    });
});
