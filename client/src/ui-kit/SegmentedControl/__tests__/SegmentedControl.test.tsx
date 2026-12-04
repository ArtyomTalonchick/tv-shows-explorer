import { ChakraProvider } from "@chakra-ui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { system } from "~/ui-kit/theme/system";
import { SegmentedControl, type SegmentedControlProps } from "../SegmentedControl";

const renderSegments = (props: Partial<SegmentedControlProps> = {}) => {
    const onChange = vi.fn();
    render(
        <ChakraProvider value={system}>
            <SegmentedControl
                options={["poster", "backdrop"]}
                value="poster"
                onChange={onChange}
                label="Design of the show cards"
                {...props}
            />
        </ChakraProvider>,
    );
    return { onChange };
};

describe("SegmentedControl", () => {
    it("marks the picked value and asks for the one clicked", () => {
        const { onChange } = renderSegments();

        fireEvent.click(screen.getByRole("radio", { name: "backdrop" }));

        expect(screen.getByRole("radiogroup", { name: "Design of the show cards" })).toBeInTheDocument();
        expect(screen.getByRole("radio", { name: "poster" })).toHaveAttribute("aria-checked", "true");
        expect(screen.getByRole("radio", { name: "backdrop" })).toHaveAttribute("aria-checked", "false");
        expect(onChange).toHaveBeenCalledWith("backdrop");
    });

    it("asks for nothing while disabled", () => {
        const { onChange } = renderSegments({ disabled: true });

        fireEvent.click(screen.getByRole("radio", { name: "backdrop" }));

        expect(onChange).not.toHaveBeenCalled();
    });

    it("is busy and asks for nothing while a change is on its way", () => {
        const { onChange } = renderSegments({ value: "backdrop", loading: true });

        fireEvent.click(screen.getByRole("radio", { name: "poster" }));

        expect(screen.getByRole("radiogroup")).toHaveAttribute("aria-busy", "true");
        expect(screen.getByRole("radio", { name: "backdrop" })).toHaveAttribute("aria-checked", "true");
        expect(onChange).not.toHaveBeenCalled();
    });
});
