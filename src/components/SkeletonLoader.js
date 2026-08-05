import React from "react";

function SkeletonLoader() {
  return (
    <div className="skeleton-container">
      <div className="skeleton-banner glass-card">
        <div className="skeleton-avatar pulse"></div>
        <div className="skeleton-text-group">
          <div className="skeleton-title pulse"></div>
          <div className="skeleton-subtitle pulse"></div>
        </div>
      </div>

      <div className="skeleton-metrics-grid">
        <div className="skeleton-card glass-card pulse"></div>
        <div className="skeleton-card glass-card pulse"></div>
        <div className="skeleton-card glass-card pulse"></div>
        <div className="skeleton-card glass-card pulse"></div>
      </div>

      <div className="skeleton-grid-2col">
        <div className="skeleton-large-card glass-card pulse"></div>
        <div className="skeleton-large-card glass-card pulse"></div>
      </div>
    </div>
  );
}

export default SkeletonLoader;
