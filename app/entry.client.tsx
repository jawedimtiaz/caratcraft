import { startTransition, StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { HydratedRouter } from "react-router/dom";

// This application is server-rendered. Hydrate the existing SSR root instead
// of calling createRoot(), which would discard the server-rendered storefront.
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
