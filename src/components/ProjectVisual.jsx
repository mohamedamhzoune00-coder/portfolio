import React from "react";

export function ProjectVisual({ type }) {
  return (
    <div className={`project-visual ${type}`} aria-hidden="true">
      <div className="visual-toolbar">
        <span />
        <span />
        <span />
      </div>
      <div className="visual-grid">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="visual-chart">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
