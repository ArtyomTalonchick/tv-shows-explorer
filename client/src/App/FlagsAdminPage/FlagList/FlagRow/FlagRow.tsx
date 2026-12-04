import type { FeatureFlagName } from "@tv-shows-explorer/shared";
import type { FC } from "react";
import { FlagCard } from "~/App/FlagsAdminPage/_components/FlagCard/FlagCard";
import { FlagHead } from "./FlagHead/FlagHead";

type FlagRowProps = {
    name: FeatureFlagName;
};

// .flag-row of design/v0.4: one flag of the registry.
export const FlagRow: FC<FlagRowProps> = ({ name }) => {
    return (
        <FlagCard control="below">
            <FlagHead name={name} />
        </FlagCard>
    );
};
