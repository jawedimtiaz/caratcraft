import { startTransition, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HydratedRouter } from "react-router/dom";

const container = document.getElementById("caratcraft-app");

if (container) {
  const root = createRoot(container);
  startTransition(() => {
    root.render(
      <StrictMode>
        <HydratedRouter />
      </StrictMode>,
    );
  });
}
