import { startTransition, StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { HydratedRouter } from "react-router/dom";

// The React Router app is SSR-enabled; preserve and hydrate the server HTML.
startTransition(() => {
  const rootElement = document.getElementById("caratcraft-app");
  if (rootElement) {
    hydrateRoot(
      rootElement,
      <StrictMode>
        <HydratedRouter />
      </StrictMode>,
    );
  } else {
    // Defensive fallback for an unexpected document shell without the app root.
    hydrateRoot(
      document,
      <StrictMode>
        <HydratedRouter />
      </StrictMode>,
    );
  }
});
