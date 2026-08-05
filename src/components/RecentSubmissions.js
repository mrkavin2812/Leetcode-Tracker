import React from "react";

function RecentSubmissions({ submissions }) {
  if (!submissions || submissions.length === 0) {
    return (
      <div className="recent-submissions-card glass-card">
        <h3>Recent Submissions</h3>
        <p className="empty-state">No recent submissions found for this profile.</p>
      </div>
    );
  }

  const formatTimestamp = (ts) => {
    if (!ts) return "";
    const sec = parseInt(ts, 10);
    if (isNaN(sec)) return ts;
    const date = new Date(sec * 1000);
    const now = new Date();
    const diffSec = Math.floor((now - date) / 1000);

    if (diffSec < 60) return "Just now";
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
    if (diffSec < 604800) return `${Math.floor(diffSec / 86400)}d ago`;
    return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  };

  const getStatusClass = (statusDisplay) => {
    if (!statusDisplay) return "status-neutral";
    const lower = statusDisplay.toLowerCase();
    if (lower.includes("accepted")) return "status-accepted";
    if (lower.includes("wrong")) return "status-wrong";
    if (lower.includes("time")) return "status-tle";
    return "status-neutral";
  };

  return (
    <div className="recent-submissions-card glass-card">
      <div className="card-header">
        <h3>Recent Submissions</h3>
        <span className="count-badge">{submissions.length} latest</span>
      </div>

      <div className="submissions-list">
        {submissions.slice(0, 10).map((sub, idx) => (
          <div key={idx} className="submission-item">
            <div className="sub-main">
              <a
                href={sub.titleSlug ? `https://leetcode.com/problems/${sub.titleSlug}/` : "#"}
                target="_blank"
                rel="noreferrer"
                className="sub-title-link"
              >
                {sub.title}
              </a>
              <div className="sub-meta">
                {sub.lang && <span className="lang-tag">{sub.lang}</span>}
                <span className="sub-time">{formatTimestamp(sub.timestamp)}</span>
              </div>
            </div>

            <div className={`sub-status-badge ${getStatusClass(sub.statusDisplay)}`}>
              {sub.statusDisplay || "Submitted"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentSubmissions;
