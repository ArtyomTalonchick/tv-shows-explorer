import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { trackPageViewed } from "~/lib/analytics/adapters/PageViewTracker/_logic/trackPageViewed";
import { PageViewTracker } from "../PageViewTracker";

vi.mock("~/lib/analytics/adapters/PageViewTracker/_logic/trackPageViewed", () => ({ trackPageViewed: vi.fn() }));

describe("PageViewTracker", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it.each(["/", "/sign-in", "/sign-up"])("tracks a view of %s", (path) => {
        render(
            <MemoryRouter initialEntries={[path]}>
                <PageViewTracker untrackedPrefix="/admin" />
            </MemoryRouter>,
        );

        expect(trackPageViewed).toHaveBeenCalledExactlyOnceWith(path);
    });

    it.each(["/admin", "/admin/flags"])("does not track a view of %s, under the untracked prefix", (path) => {
        render(
            <MemoryRouter initialEntries={[path]}>
                <PageViewTracker untrackedPrefix="/admin" />
            </MemoryRouter>,
        );

        expect(trackPageViewed).not.toHaveBeenCalled();
    });
});
