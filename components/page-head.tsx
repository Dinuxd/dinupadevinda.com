import type { ReactNode } from "react";

/** Black title band used at the top of every inner page. The About page adds a photo panel. */
export function PageHead({ title, lead, panel, children }: { title: string; lead: string; panel?: ReactNode; children?: ReactNode }) {
  return (
    <header className={panel ? "page-head split" : "page-head"}>
      <div className="split-text">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
      {panel ? <div className="split-panel">{panel}</div> : null}
    </header>
  );
}
