import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { setContext } from "~/lib/activity";
import { ActivityContextTracker } from "../ActivityContextTracker";

const FLAGS = { showCard: "poster", signUp: true, announcement: null };

vi.mock("~/lib/activity", () => ({ setContext: vi.fn() }));
vi.mock("~/lib/featureFlags", () => ({ useAllFeatureFlags: () => FLAGS }));

describe("ActivityContextTracker", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it.each(["/", "/sign-in", "/sign-up"])("sets the context of %s with the flags", (path) => {
        render(
            <MemoryRouter initialEntries={[path]}>
                <ActivityContextTracker />
            </MemoryRouter>,
        );

        expect(setContext).toHaveBeenCalledExactlyOnceWith({ path, flags: FLAGS });
    });

    it.each(["/admin/flags", "/admin/analytics"])("sets no context on %s, a page of the admin area", (path) => {
        render(
            <MemoryRouter initialEntries={[path]}>
                <ActivityContextTracker />
            </MemoryRouter>,
        );

        expect(setContext).not.toHaveBeenCalled();
    });
});
