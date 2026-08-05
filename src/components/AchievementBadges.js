import React from "react";
import { calculateAchievements } from "../services/insightsEngine";

function AchievementBadges({ userData }) {
  const badges = calculateAchievements(userData);
  const unlockedCount = badges.filter(b => b.unlocked).length;

  return (
    <div className="achievements-card glass-card">
      <div className="card-header">
        <div>
          <h3>Achievement Badges & Trophies</h3>
          <p className="card-subtitle">
            Unlocked <strong>{unlockedCount}</strong> of {badges.length} badges based on real LeetCode milestones
          </p>
        </div>
        <div className="unlocked-counter-pill">
          🏆 {unlockedCount} / {badges.length} Unlocked
        </div>
      </div>

      <div className="badges-grid">
        {badges.map((badge) => {
          const progressPercent = Math.min(100, Math.round((badge.progress / badge.max) * 100));
          return (
            <div
              key={badge.id}
              className={`badge-card ${badge.unlocked ? "badge-unlocked" : "badge-locked"}`}
            >
              <div className="badge-icon-box">
                <span className="badge-emoji">{badge.icon}</span>
                {badge.unlocked && <span className="unlocked-checkmark">✓</span>}
              </div>

              <div className="badge-info-body">
                <div className="badge-title-row">
                  <h4>{badge.title}</h4>
                  <span className={`badge-tier-tag tier-${badge.tier.toLowerCase()}`}>
                    {badge.tier}
                  </span>
                </div>
                <p className="badge-desc">{badge.description}</p>

                <div className="badge-progress-container">
                  <div className="badge-progress-bg">
                    <div
                      className="badge-progress-fill"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <span className="badge-progress-text">
                    {badge.progress} / {badge.max}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AchievementBadges;
