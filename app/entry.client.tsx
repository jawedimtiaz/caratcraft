import { startTransition, StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { HydratedRouter } from "react-router/dom";

interface DetachedExternalNode {
  parent: Element;
  node: Element;
}

function detachExternalDocumentNodes(): DetachedExternalNode[] {
  const detached: DetachedExternalNode[] = [];
  if (typeof document === "undefined") {
    return detached;
  }

  const htmlEl = document.documentElement;
  if (htmlEl) {
    for (const child of Array.from(htmlEl.children)) {
      const tag = child.tagName;
      if (tag !== "HEAD" && tag !== "BODY") {
        detached.push({ parent: htmlEl, node: child });
        child.remove();
      }
    }
  }

  const bodyEl = document.body;
  if (bodyEl) {
    for (const child of Array.from(bodyEl.children)) {
      const tag = child.tagName;
      if (
        child.id !== "caratcraft-app" &&
        tag !== "SCRIPT" &&
        tag !== "STYLE" &&
        tag !== "LINK"
      ) {
        detached.push({ parent: bodyEl, node: child });
        child.remove();
      }
    }
  }

  return detached;
}

const externalNodes = detachExternalDocumentNodes();

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <HydratedRouter />
    </StrictMode>,
  );

  if (externalNodes.length > 0) {
    requestAnimationFrame(() => {
      for (const { parent, node } of externalNodes) {
        if (!node.isConnected && parent.isConnected) {
          parent.appendChild(node);
        }
      }
    });
  }
});
