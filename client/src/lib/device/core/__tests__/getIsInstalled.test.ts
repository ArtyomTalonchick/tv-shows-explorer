import { getIsInstalled } from "../getIsInstalled";

const stubMedia = (matches: boolean): void => {
    vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches })),
    );
};

describe("getIsInstalled", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("reads an app in a tab of the browser", () => {
        stubMedia(false);

        expect(getIsInstalled()).toBe(false);
    });

    it("reads an app installed, by its display mode", () => {
        stubMedia(true);

        expect(getIsInstalled()).toBe(true);
    });

    it("reads an app installed on iOS, by navigator.standalone", () => {
        stubMedia(false);
        vi.stubGlobal("navigator", { ...navigator, standalone: true });

        expect(getIsInstalled()).toBe(true);
    });
});
