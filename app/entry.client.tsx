import { startTransition, StrictMode, useEffect } from "react";
import { hydrateRoot } from "react-dom/client";
import { HydratedRouter } from "react-router/dom";

interface DetachedExternalNode {
  parent: HTMLElement;
  node: ChildNode;
}

function detachExternalDocumentNodes(): DetachedExternalNode[] {
  const detached: DetachedExternalNode[] = [];
  if (typeof document === "undefined") {
    return detached;
  }

  const htmlEl = document.documentElement;
  if (htmlEl) {
    for (const child of Array.from(htmlEl.childNodes)) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        const tag = (child as HTMLElement).tagName;
        if (tag !== "HEAD" && tag !== "BODY") {
          detached.push({ parent: htmlEl, node: child });
          child.remove();
        }
      }
    }
  }

  const bodyEl = document.body;
  if (bodyEl) {
    for (const child of Array.from(bodyEl.childNodes)) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        const el = child as HTMLElement;
        const tag = el.tagName;
        if (
          el.id !== "caratcraft-app" &&
          tag !== "SCRIPT" &&
          tag !== "STYLE" &&
          tag !== "LINK"
        ) {
          detached.push({ parent: bodyEl, node: child });
          child.remove();
        }
      } else if (
        child.nodeType === Node.TEXT_NODE &&
        child.textContent &&
        child.textContent.trim().length > 0
      ) {
        detached.push({ parent: bodyEl, node: child });
        child.remove();
      }
    }
  }

  return detached;
}

const externalNodes = detachExternalDocumentNodes();

function ClientHydrationRoot() {
  useEffect(() => {
    if (externalNodes.length === 0) return;
    for (const { parent, node } of externalNodes) {
      if (!node.isConnected && parent.isConnected) {
        parent.appendChild(node);
      }
    }
    externalNodes.length = 0;
  }, []);

  return <HydratedRouter />;
}

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <ClientHydrationRoot />
    </StrictMode>,
  );
});
