import { chakra } from "@chakra-ui/react";
import type { FC } from "react";
import { FlagRow } from "./FlagRow/FlagRow";
import { usePresenter } from "./_logic/usePresenter";

// .flag-list of design/v0.4: a row per flag of the registry, in its order.
export const FlagList: FC = () => {
    const { names } = usePresenter();

    return (
        <chakra.ul display="grid" gap="4" listStyleType="none">
            {names.map((name) => (
                <FlagRow key={name} name={name} />
            ))}
        </chakra.ul>
    );
};
