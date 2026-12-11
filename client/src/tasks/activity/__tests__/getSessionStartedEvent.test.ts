import { getIsInstalled, getIsTouchScreen } from "~/lib/device";
import { getSessionStartedEvent } from "../getSessionStartedEvent";

vi.mock("~/lib/device", () => ({ getIsInstalled: vi.fn(), getIsTouchScreen: vi.fn() }));

describe("getSessionStartedEvent", () => {
    it.each([
        [true, "phone"],
        [false, "desktop"],
    ] as const)("names a device with a touch screen %s a %s", (touch, device) => {
        vi.mocked(getIsTouchScreen).mockReturnValue(touch);
        vi.mocked(getIsInstalled).mockReturnValue(true);

        expect(getSessionStartedEvent()).toEqual({ name: "sessionStarted", payload: { device, installed: true } });
    });
});
