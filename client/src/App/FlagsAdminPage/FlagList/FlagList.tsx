import { chakra } from "@chakra-ui/react";
import type { FC } from "react";
import { FLAG_NAMES } from "~/App/FlagsAdminPage/constants";
import { FlagRow } from "./FlagRow/FlagRow";

// .flag-list of design/v0.4: a row per flag of the registry, in its order.
export const FlagList: FC = () => {
    return (
        <chakra.ul display="grid" gap="4" listStyleType="none">
            {FLAG_NAMES.map((name) => (
                <FlagRow key={name} name={name} />
            ))}
        </chakra.ul>
    );
};
