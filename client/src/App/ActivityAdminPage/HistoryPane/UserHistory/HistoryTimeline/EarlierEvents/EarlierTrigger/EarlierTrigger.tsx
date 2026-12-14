import { Box } from "@chakra-ui/react";
import type { FC } from "react";
import { usePresenter } from "./_logic/usePresenter";

// The end of the history while it has earlier events: an empty mark, which loads them once it is scrolled to.
export const EarlierTrigger: FC = () => {
    const ref = usePresenter();

    return <Box ref={ref} h="1px" aria-hidden="true" />;
};
