import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { LocaleProvider } from "./i18n/LocaleContext.jsx";
import { WhatWeFalsified } from "./components/WhatWeFalsified.jsx";
import { registerServiceWorker } from "./registerServiceWorker.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LocaleProvider>
      <WhatWeFalsified />
    </LocaleProvider>
  </StrictMode>,
);

registerServiceWorker();
