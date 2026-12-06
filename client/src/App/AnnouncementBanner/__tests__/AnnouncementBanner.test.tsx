import { render, screen } from "@testing-library/react";
import { useFeatureFlag } from "~/lib/featureFlags";
import { Provider } from "~/App/Provider/Provider";
import { AnnouncementBanner } from "../AnnouncementBanner";

vi.mock("~/lib/featureFlags", () => ({ useFeatureFlag: vi.fn() }));

const renderBanner = (): void => {
    render(
        <Provider>
            <AnnouncementBanner />
        </Provider>,
    );
};

describe("AnnouncementBanner", () => {
    it("shows the text of the flag as text, never as markup", () => {
        vi.mocked(useFeatureFlag).mockReturnValue("<b>Maintenance</b> on Sunday");
        renderBanner();

        expect(screen.getByRole("status")).toHaveTextContent("<b>Maintenance</b> on Sunday");
        expect(screen.getByRole("status").querySelector("b")).toBeNull();
    });

    it("shows nothing while the flag has no text", () => {
        vi.mocked(useFeatureFlag).mockReturnValue(null);
        renderBanner();

        expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });
});
