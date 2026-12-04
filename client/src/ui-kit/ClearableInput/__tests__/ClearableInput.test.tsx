import { ChakraProvider } from "@chakra-ui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { system } from "~/ui-kit/theme/system";
import { ClearableInput } from "../ClearableInput";

const renderInput = (value: string) => {
    const onChange = vi.fn();
    render(
        <ChakraProvider value={system}>
            <ClearableInput aria-label="Banner" value={value} onChange={onChange} />
        </ChakraProvider>,
    );
    return onChange;
};

describe("ClearableInput", () => {
    it("clears the text by Clear", () => {
        const onChange = renderInput("Maintenance");

        fireEvent.click(screen.getByRole("button", { name: "Clear the text" }));

        expect(onChange).toHaveBeenCalledWith("");
    });

    it("shows no Clear in an empty field", () => {
        renderInput("");

        expect(screen.queryByRole("button", { name: "Clear the text" })).not.toBeInTheDocument();
    });
});
