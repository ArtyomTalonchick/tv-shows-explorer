import { chakra } from "@chakra-ui/react";
import type { FeatureFlagName } from "@tv-shows-explorer/shared";
import type { FC } from "react";
import { FlagHead } from "./FlagHead/FlagHead";

type FlagRowProps = {
    name: FeatureFlagName;
};

// .flag-row of design/v0.4: one flag of the registry.
export const FlagRow: FC<FlagRowProps> = ({ name }) => {
    return (
        <chakra.li
            display="grid"
            gridTemplateColumns="minmax(0, 1fr)"
            alignItems="center"
            gap="4"
            p={{ base: "4", md: "6" }}
            borderWidth="1px"
            borderColor="border"
            rounded="lg"
            bg="bg.subtle"
        >
            <FlagHead name={name} />
        </chakra.li>
    );
};
