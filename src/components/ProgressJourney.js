import React from "react";

const MILESTONES = [
  { id: 1, title: "Beginner", target: 10, icon: "🌱" },
  { id: 2, title: "Explorer", target: 100, icon: "🥉" },
  { id: 3, title: "DSA Master", target: 300, icon: "🥇" },
  { id: 4, title: "Interview Ready", target: 500, icon: "🎯" },
  { id: 5, title: "Grandmaster", target: 1000, icon: "🚀" }
];

function ProgressJourney({ totalSolved = 0 }) {
  // Find current milestone index
  let currentIndex = 0;
  for (let i = 0; i < MILESTONES.length; i++) {
    if (totalSolved >= MILESTONES[i].target) {
      currentIndex = i;
    }
  }

  // Line progress percentage
  const maxTarget = 1000;
  const lineProgress = Math.min(100, Math.round((totalSolved / maxTarget) * 100));

  return (
    <div className="progress-journey-card glass-card">
      <div className="card-header">
        <div>
          <h3>Level Progression Journey</h3>
          <p className="card-subtitle">Your milestone journey from Beginner to Algorithmic Grandmaster</p>
        </div>
        <div className="journey-rank-badge">
          {MILESTONES[currentIndex].icon} {MILESTONES[currentIndex].title} Level
        </div>
      </div>

      <div className="journey-track-wrapper">
        <div className="journey-track-bg">
          <div
            className="journey-track-fill"
            style={{ width: `${lineProgress}%` }}
          />
        </div>

        <div className="journey-nodes-row">
          {MILESTONES.map((m, idx) => {
            const isPassed = totalSolved >= m.target;
            const isCurrent = idx === currentIndex;

            return (
              <div
                key={m.id}
                className={`journey-node ${isPassed ? "node-passed" : ""} ${isCurrent ? "node-current" : ""}`}
              >
                <div className="node-icon-box">
                  <span className="node-emoji">{m.icon}</span>
                  {isCurrent && <div className="node-pulse-ring" />}
                </div>

                <div className="node-label-box">
                  <span className="node-title">{m.title}</span>
                  <span className="node-target">{m.target} Solved</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ProgressJourney;
