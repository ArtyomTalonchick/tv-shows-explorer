import { ChakraProvider } from "@chakra-ui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { system } from "~/ui-kit/theme/system";
import { FieldButton } from "../FieldButton";

describe("FieldButton", () => {
    it("is named by its label and calls onClick on a press", () => {
        const onClick = vi.fn();
        render(
            <ChakraProvider value={system}>
                <FieldButton icon="close" label="Clear" onClick={onClick} />
            </ChakraProvider>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Clear" }));

        expect(onClick).toHaveBeenCalledOnce();
    });
});
