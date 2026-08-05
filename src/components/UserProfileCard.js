import React from "react";

function UserProfileCard({ userData, onRefresh }) {
  if (!userData) return null;

  const {
    username,
    name,
    avatar,
    ranking,
    reputation,
    totalSolved = 0,
    streak = 0,
    totalActiveDays = 0,
    contest = null,
    languages = []
  } = userData;

  // Calculate Developer Level (e.g. Level 1 to 50 based on total solved & contest rating)
  const baseLevel = Math.floor(totalSolved / 25) + 1;
  const contestBonus = contest && contest.rating ? Math.floor(contest.rating / 200) : 0;
  const userLevel = baseLevel + contestBonus;

  // Determine Level Title
  let levelTitle = "Novice Coder";
  if (userLevel >= 30) levelTitle = "Grandmaster Solver";
  else if (userLevel >= 20) levelTitle = "Master Competitor";
  else if (userLevel >= 12) levelTitle = "Advanced Algorithmist";
  else if (userLevel >= 5) levelTitle = "DSA Specialist";

  // Calculate profile completion score out of 100
  let score = 35;
  if (totalSolved >= 10) score += 15;
  if (totalSolved >= 100) score += 15;
  if (streak > 0) score += 10;
  if (contest && contest.rating) score += 15;
  if (languages.length >= 2) score += 10;
  const completionScore = Math.min(score, 100);

  // SVG Circular progress math
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (completionScore / 100) * circumference;

  return (
    <div className="hero-gaming-card glass-card">
      <div className="hero-gaming-bg-glow"></div>

      <div className="hero-gaming-content">
        <div className="hero-gaming-left">
          <div className="hero-gaming-avatar-box">
            {avatar ? (
              <img src={avatar} alt={username} className="hero-gaming-avatar-img" />
            ) : (
              <div className="hero-gaming-avatar-fallback">{username.charAt(0).toUpperCase()}</div>
            )}
            {streak > 0 && (
              <div className="hero-gaming-streak-flame" title={`${streak}-Day Active Streak`}>
                🔥 {streak}d
              </div>
            )}
          </div>

          <div className="hero-gaming-info">
            <div className="hero-level-badge">
              <span className="level-num">LVL {userLevel}</span>
              <span className="level-divider">•</span>
              <span className="level-name">{levelTitle}</span>
            </div>

            <h1 className="hero-gaming-title">{name || username}</h1>
            <div className="hero-gaming-handle">@{username}</div>

            <div className="hero-gaming-tags-row">
              {ranking && (
                <div className="hero-mini-tag">
                  <span className="tag-icon">🌐</span>
                  <span>#{ranking.toLocaleString()}</span>
                </div>
              )}
              {contest && contest.rating && (
                <div className="hero-mini-tag contest-highlight">
                  <span className="tag-icon">🏆</span>
                  <span>{contest.rating} Rating</span>
                </div>
              )}
              {totalActiveDays > 0 && (
                <div className="hero-mini-tag">
                  <span className="tag-icon">⚡</span>
                  <span>{totalActiveDays} Active Days</span>
                </div>
              )}
              {reputation > 0 && (
                <div className="hero-mini-tag">
                  <span className="tag-icon">⭐</span>
                  <span>{reputation} Rep</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* CIRCULAR PROFILE MASTERY SCORE METER */}
        <div className="hero-gaming-right">
          <div className="mastery-meter-box">
            <div className="ring-svg-wrapper">
              <svg width="88" height="88" className="ring-svg">
                <circle cx="44" cy="44" r={radius} className="ring-bg-path" />
                <circle
                  cx="44"
                  cy="44"
                  r={radius}
                  className="ring-progress-path"
                  style={{
                    strokeDasharray: circumference,
                    strokeDashoffset: strokeDashoffset
                  }}
                />
              </svg>
              <div className="ring-center-text">
                <span className="ring-score-num">{completionScore}%</span>
              </div>
            </div>
            <span className="ring-caption">Profile Mastery</span>
          </div>

          <button onClick={onRefresh} className="hero-sync-btn" title="Sync LeetCode Stats">
            🔄 Sync
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserProfileCard;
