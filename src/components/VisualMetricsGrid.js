import React from "react";

function VisualMetricsGrid({ userData }) {
  if (!userData) return null;

  const {
    totalSolved = 0,
    easySolved = 0,
    mediumSolved = 0,
    hardSolved = 0,
    totalQuestions = 4013,
    totalEasy = 958,
    totalMedium = 2095,
    totalHard = 960,
    streak = 0,
    solvedThisWeek = 0,
    solvedThisMonth = 0,
    acceptanceRate
  } = userData;

  // Overall Solved Ratio Math
  const overallPercent = Math.min(100, Math.round((totalSolved / (totalQuestions || 4000)) * 100 * 10) / 10);
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const totalOffset = circumference - (overallPercent / 100) * circumference;

  // Mini Difficulty Percentages
  const easyPercent = totalEasy ? Math.min(100, Math.round((easySolved / totalEasy) * 100)) : 0;
  const mediumPercent = totalMedium ? Math.min(100, Math.round((mediumSolved / totalMedium) * 100)) : 0;
  const hardPercent = totalHard ? Math.min(100, Math.round((hardSolved / totalHard) * 100)) : 0;

  return (
    <div className="visual-metrics-grid">
      {/* 1. TOTAL SOLVED CIRCULAR CHART CARD */}
      <div className="visual-metric-card glass-card">
        <div className="visual-card-top">
          <span className="visual-card-title">Total Solved</span>
          <span className="visual-icon">🎯</span>
        </div>

        <div className="total-solved-ring-container">
          <div className="ring-svg-wrapper">
            <svg width="84" height="84" className="ring-svg">
              <circle cx="42" cy="42" r={radius} className="ring-bg-path" />
              <circle
                cx="42"
                cy="42"
                r={radius}
                className="ring-progress-path ring-total-path"
                style={{
                  strokeDasharray: circumference,
                  strokeDashoffset: totalOffset
                }}
              />
            </svg>
            <div className="ring-center-text">
              <span className="big-num">{totalSolved}</span>
            </div>
          </div>

          <div className="ring-stats-detail">
            <div className="solved-ratio-line">
              <strong>{totalSolved}</strong> / {totalQuestions || 4013}
            </div>
            <div className="percent-tag">{overallPercent}% of LeetCode</div>
            {acceptanceRate && (
              <div className="acc-rate-pill">📈 {acceptanceRate}% Acc</div>
            )}
          </div>
        </div>
      </div>

      {/* 2. DIFFICULTY PROGRESS RINGS CARD */}
      <div className="visual-metric-card glass-card">
        <div className="visual-card-top">
          <span className="visual-card-title">Difficulty Breakdown</span>
          <span className="visual-icon">⚡</span>
        </div>

        <div className="diff-rings-row">
          {/* EASY */}
          <div className="diff-ring-item">
            <div className="mini-ring-wrapper">
              <svg width="52" height="52" className="mini-ring-svg">
                <circle cx="26" cy="26" r="20" className="ring-bg-path" />
                <circle
                  cx="26"
                  cy="26"
                  r="20"
                  className="ring-progress-path easy-stroke"
                  style={{
                    strokeDasharray: 2 * Math.PI * 20,
                    strokeDashoffset: (2 * Math.PI * 20) - (easyPercent / 100) * (2 * Math.PI * 20)
                  }}
                />
              </svg>
              <span className="mini-ring-val easy-color">{easySolved}</span>
            </div>
            <span className="diff-ring-label">Easy</span>
          </div>

          {/* MEDIUM */}
          <div className="diff-ring-item">
            <div className="mini-ring-wrapper">
              <svg width="52" height="52" className="mini-ring-svg">
                <circle cx="26" cy="26" r="20" className="ring-bg-path" />
                <circle
                  cx="26"
                  cy="26"
                  r="20"
                  className="ring-progress-path medium-stroke"
                  style={{
                    strokeDasharray: 2 * Math.PI * 20,
                    strokeDashoffset: (2 * Math.PI * 20) - (mediumPercent / 100) * (2 * Math.PI * 20)
                  }}
                />
              </svg>
              <span className="mini-ring-val medium-color">{mediumSolved}</span>
            </div>
            <span className="diff-ring-label">Medium</span>
          </div>

          {/* HARD */}
          <div className="diff-ring-item">
            <div className="mini-ring-wrapper">
              <svg width="52" height="52" className="mini-ring-svg">
                <circle cx="26" cy="26" r="20" className="ring-bg-path" />
                <circle
                  cx="26"
                  cy="26"
                  r="20"
                  className="ring-progress-path hard-stroke"
                  style={{
                    strokeDasharray: 2 * Math.PI * 20,
                    strokeDashoffset: (2 * Math.PI * 20) - (hardPercent / 100) * (2 * Math.PI * 20)
                  }}
                />
              </svg>
              <span className="mini-ring-val hard-color">{hardSolved}</span>
            </div>
            <span className="diff-ring-label">Hard</span>
          </div>
        </div>
      </div>

      {/* 3. STREAK FLAME METER CARD */}
      <div className="visual-metric-card glass-card">
        <div className="visual-card-top">
          <span className="visual-card-title">Daily Streak</span>
          <span className="visual-icon">🔥</span>
        </div>

        <div className="streak-meter-body">
          <div className="streak-main-val">
            <span className="fire-icon">🔥</span>
            <span className="streak-count">{streak}</span>
            <span className="streak-unit">Days</span>
          </div>

          <div className="streak-bars-graphic">
            {[1, 2, 3, 4, 5, 6, 7].map((dayNum) => (
              <div
                key={dayNum}
                className={`streak-bar ${dayNum <= Math.min(streak, 7) ? "active-fire" : ""}`}
                title={`Day ${dayNum}`}
              />
            ))}
          </div>
          <span className="streak-sub-text">Current active streak momentum</span>
        </div>
      </div>

      {/* 4. RECENT MOMENTUM SPARKLINE CARD */}
      <div className="visual-metric-card glass-card">
        <div className="visual-card-top">
          <span className="visual-card-title">Solving Pace</span>
          <span className="visual-icon">🚀</span>
        </div>

        <div className="pace-visual-body">
          <div className="pace-bars-wrapper">
            <div className="pace-bar-item">
              <span className="pace-bar-val">{solvedThisWeek}</span>
              <div className="pace-bar-bg">
                <div
                  className="pace-bar-fill week-fill"
                  style={{ height: `${Math.min(100, Math.max(15, solvedThisWeek * 8))}%` }}
                />
              </div>
              <span className="pace-bar-label">This Week</span>
            </div>

            <div className="pace-bar-item">
              <span className="pace-bar-val">{solvedThisMonth}</span>
              <div className="pace-bar-bg">
                <div
                  className="pace-bar-fill month-fill"
                  style={{ height: `${Math.min(100, Math.max(15, solvedThisMonth * 3))}%` }}
                />
              </div>
              <span className="pace-bar-label">This Month</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VisualMetricsGrid;
