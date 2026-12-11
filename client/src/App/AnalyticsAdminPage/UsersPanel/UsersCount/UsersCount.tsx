import { Skeleton } from "@chakra-ui/react";
import type { FC } from "react";

// How many users the panel lists, or its skeleton while they load.
export const UsersCount: FC = () => {
    return <Skeleton shape="lineShort" aria-hidden="true" />;
};
