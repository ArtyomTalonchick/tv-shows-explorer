import type { FC } from "react";
import { AdminMain } from "~/App/_components/AdminMain/AdminMain";
import type { FlagsStatus } from "~/types/FlagsStatus";
import { FlagList } from "./FlagList/FlagList";
import { FlagsFailed } from "./FlagsFailed/FlagsFailed";
import { FlagsDenied } from "./FlagsDenied/FlagsDenied";
import { FlagsLoading } from "./FlagsLoading/FlagsLoading";
import { usePresenter } from "./_logic/usePresenter";

// What the page shows below its title, by where the check of the token is.
const CONTENTS = {
    checking: FlagsLoading,
    valid: FlagList,
    denied: FlagsDenied,
    failed: FlagsFailed,
} satisfies Record<FlagsStatus, FC>;

// The flags admin page, `/admin/flags`: every flag of the registry in a narrow column. It shows the flags only to the
// token of the admin link.
export const FlagsAdminPage: FC = () => {
    const { status } = usePresenter();
    const Content = CONTENTS[status];

    return (
        <AdminMain title="Feature flags" lead="A change reaches every open page at once." width="narrow">
            <Content />
        </AdminMain>
    );
};
