import "@fontsource/archivo/400.css";
import "@fontsource/archivo/500.css";
import "@fontsource/archivo/600.css";
import "@fontsource/archivo/700.css";
import "@fontsource/archivo/800.css";
import "@fontsource/archivo/900.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App/App";
import { Provider } from "./App/Provider/Provider";
import { loadFeatureFlags } from "./lib/featureFlags";
import { connectAnalytics } from "./tasks/analytics/connectAnalytics";
import { connectFeatureFlags } from "./tasks/flags/connectFeatureFlags";
import { connectApiToSession } from "./tasks/session/connectApiToSession";

const root = document.getElementById("root");
if (!root) {
    throw new Error("No #root element in index.html");
}

connectApiToSession();
connectFeatureFlags();
connectAnalytics();
// The flags are asked for at once, so a page knows them before the first action that depends on one.
void loadFeatureFlags();

createRoot(root).render(
    <StrictMode>
        <Provider>
            <App />
        </Provider>
    </StrictMode>,
);
