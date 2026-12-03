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
import { connectApiToSession } from "./tasks/session/connectApiToSession";

const root = document.getElementById("root");
if (!root) {
    throw new Error("No #root element in index.html");
}

connectApiToSession();

createRoot(root).render(
    <StrictMode>
        <Provider>
            <App />
        </Provider>
    </StrictMode>,
);
