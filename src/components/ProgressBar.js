import React from "react";

function ProgressBar({ value, max }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className="progress-wrap" aria-label="Timer">
      <div className="progress-bar" style={{ width: `${pct}%` }} />
    </div>
  );
}

export default ProgressBar;
