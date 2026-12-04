import { ChakraProvider } from "@chakra-ui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { system } from "~/ui-kit/theme/system";
import { Switch, type SwitchProps } from "../Switch";

const renderSwitch = (props: Partial<SwitchProps> = {}) => {
    const onChange = vi.fn();
    render(
        <ChakraProvider value={system}>
            <Switch checked={false} onChange={onChange} label="New accounts can be created" {...props} />
        </ChakraProvider>,
    );
    return { onChange, control: screen.getByRole("switch", { name: "New accounts can be created" }) };
};

describe("Switch", () => {
    it.each([
        { checked: false, text: "Off", next: true },
        { checked: true, text: "On", next: false },
    ])("shows $text when checked is $checked and asks for $next on a click", ({ checked, text, next }) => {
        const { onChange, control } = renderSwitch({ checked });

        fireEvent.click(control);

        expect(control).toHaveAttribute("aria-checked", String(checked));
        expect(control).toHaveTextContent(text);
        expect(onChange).toHaveBeenCalledWith(next);
    });

    it("asks for nothing while disabled", () => {
        const { onChange, control } = renderSwitch({ disabled: true });

        fireEvent.click(control);

        expect(onChange).not.toHaveBeenCalled();
    });

    it("is busy and asks for nothing while a change is on its way", () => {
        const { onChange, control } = renderSwitch({ checked: true, loading: true });

        fireEvent.click(control);

        expect(control).toHaveAttribute("aria-busy", "true");
        expect(control).toHaveTextContent("On");
        expect(onChange).not.toHaveBeenCalled();
    });
});
