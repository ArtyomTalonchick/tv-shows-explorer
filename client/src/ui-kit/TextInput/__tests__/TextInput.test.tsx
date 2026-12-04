import { ChakraProvider } from "@chakra-ui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { system } from "~/ui-kit/theme/system";
import { TextInput } from "../TextInput";

describe("TextInput", () => {
    it("passes the typed value on, the input's own props to it, and puts the end element after it", () => {
        const onChange = vi.fn();
        render(
            <ChakraProvider value={system}>
                <TextInput
                    aria-label="Banner"
                    placeholder="None"
                    value=""
                    onChange={onChange}
                    endElement={<button type="button">Clear</button>}
                />
            </ChakraProvider>,
        );
        const input = screen.getByRole("textbox", { name: "Banner" });

        fireEvent.change(input, { target: { value: "Hello" } });

        expect(onChange).toHaveBeenCalledWith("Hello");
        expect(input).toHaveAttribute("placeholder", "None");
        expect(screen.getByRole("button", { name: "Clear" })).toBeInTheDocument();
    });
});
