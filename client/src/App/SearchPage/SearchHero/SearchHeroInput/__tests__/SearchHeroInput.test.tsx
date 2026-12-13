import { ChakraProvider } from "@chakra-ui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { trackEvent } from "~/lib/activity";
import { system } from "~/ui-kit/theme/system";
import { SearchHeroInput } from "../SearchHeroInput";
import { openResults } from "../_logic/openResults/openResults";

vi.mock("../_logic/openResults/openResults", () => ({ openResults: vi.fn(async () => {}) }));
vi.mock("~/lib/activity", async (importOriginal) => ({
    ...(await importOriginal<typeof import("~/lib/activity")>()),
    trackEvent: vi.fn(),
}));

const field = (): HTMLElement => screen.getByRole("searchbox", { name: "Search shows" });

describe("SearchHeroInput", () => {
    beforeEach(() => {
        vi.mocked(openResults).mockClear();
        vi.mocked(trackEvent).mockClear();
        render(
            <ChakraProvider value={system}>
                <SearchHeroInput />
            </ChakraProvider>,
        );
    });

    it("tracks its click and opens the results when it is focused", () => {
        fireEvent.focus(field());

        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("clicked", { target: "searchField" });
        expect(openResults).toHaveBeenCalledExactlyOnceWith({ openKeyboardFirst: false });
    });

    it("tracks its click and opens the results when it is tapped", () => {
        fireEvent.touchEnd(field());

        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("clicked", { target: "searchField" });
        expect(openResults).toHaveBeenCalledExactlyOnceWith({ openKeyboardFirst: true });
    });

    it("carries no mark of its own: its click is tracked by hand", () => {
        expect(field()).not.toHaveAttribute("data-activity");
    });
});
