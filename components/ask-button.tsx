"use client";

/** Opens the chat widget from anywhere on the page. */
export function AskButton({ children }: { children: React.ReactNode }) {
  return (
    <button type="button" className="button button-quiet" onClick={() => window.dispatchEvent(new Event("portfolio-chat:open"))}>
      {children}
    </button>
  );
}
