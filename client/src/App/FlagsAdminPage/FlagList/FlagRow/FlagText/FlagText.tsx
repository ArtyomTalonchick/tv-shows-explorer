import { Button, chakra } from "@chakra-ui/react";
import type { FC } from "react";
import { ClearableInput } from "~/ui-kit/ClearableInput/ClearableInput";
import { usePresenter, type FlagTextProps } from "./_logic/usePresenter";

export type { FlagTextProps } from "./_logic/usePresenter";

// The control of a text flag: a field with the flag's text, and Save after it — beside it from md, under it on a phone.
export const FlagText: FC<FlagTextProps> = (props) => {
    const { field, save } = usePresenter(props);

    return (
        <>
            {/* The field takes the room the buttons leave, and a line of its own on a phone. */}
            <chakra.div flex="1" flexBasis={{ base: "full", md: "0" }} minW="0">
                <ClearableInput {...field} />
            </chakra.div>
            <Button size="sm" {...save}>
                Save
            </Button>
        </>
    );
};
