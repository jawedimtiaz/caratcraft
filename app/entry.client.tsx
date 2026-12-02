import { startTransition, StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { HydratedRouter } from "react-router/dom";

startTransition(() => {
  const rootElement = document.getElementById("caratcraft-app");
  if (rootElement) {
    createRoot(rootElement).render(
      <StrictMode>
        <HydratedRouter />
      </StrictMode>,
    );
  } else {
    hydrateRoot(
      document,
      <StrictMode>
        <HydratedRouter />
      </StrictMode>,
    );
  }
});
