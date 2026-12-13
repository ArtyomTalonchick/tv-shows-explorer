import { ChakraProvider } from "@chakra-ui/react";
import { render, screen } from "@testing-library/react";
import { system } from "~/ui-kit/theme/system";
import { searchStore } from "~/stores/searchStore/searchStore";
import { clearSearch } from "~/tasks/search/clearSearch";
import { SearchField } from "../SearchField";

describe("SearchField", () => {
    beforeEach(() => {
        clearSearch();
        searchStore.setState({ value: "dark" });
    });

    it("marks its × for tracking, as the clear button of the field", () => {
        render(
            <ChakraProvider value={system}>
                <SearchField clearable />
            </ChakraProvider>,
        );

        const clear = screen.getByRole("button", { name: "Clear search" });
        expect(clear).toHaveAttribute("data-activity", "searchClear");
        expect(clear).toHaveAttribute("data-activity-place", "field");
    });
});
