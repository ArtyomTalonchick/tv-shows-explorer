import type { FC } from "react";
import { StateMessage } from "~/ui-kit/StateMessage/StateMessage";
import { StateMain } from "../_components/StateMain/StateMain";

// The admin area opened by a link with no admin token, or a wrong one: no page, only what to do. One token opens
// every admin page, so a bad link reads the same on each.
export const AdminDenied: FC = () => {
    return (
        <StateMain>
            <StateMessage
                tone="error"
                icon="lock"
                title="Open this page by the admin link"
                text="This link has no admin token, or its token is wrong. Ask for the link again."
            />
        </StateMain>
    );
};
