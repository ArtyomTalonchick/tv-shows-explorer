import { getIsTouchScreen } from "../getIsTouchScreen";

const stubMedia = (matches: boolean): void => {
    vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches })),
    );
};

describe("getIsTouchScreen", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("reads a precise pointer, a mouse or a touchpad", () => {
        stubMedia(false);

        expect(getIsTouchScreen()).toBe(false);
    });

    it("reads a touch screen", () => {
        stubMedia(true);

        expect(getIsTouchScreen()).toBe(true);
    });
});
