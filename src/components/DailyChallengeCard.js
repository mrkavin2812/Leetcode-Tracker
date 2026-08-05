import React from "react";

function DailyChallengeCard({ daily }) {
  if (!daily) return null;

  const getDiffClass = (diff) => {
    if (!diff) return "diff-easy";
    const d = diff.toLowerCase();
    if (d === "medium") return "diff-medium";
    if (d === "hard") return "diff-hard";
    return "diff-easy";
  };

  const problemUrl = daily.questionLink
    ? (daily.questionLink.startsWith("http") ? daily.questionLink : `https://leetcode.com${daily.questionLink}`)
    : (daily.titleSlug ? `https://leetcode.com/problems/${daily.titleSlug}/` : "https://leetcode.com/problemset/all/");

  return (
    <div className="daily-challenge-card glass-card">
      <div className="daily-badge-pill">🔥 Daily Challenge</div>
      <div className="daily-content">
        <div className="daily-info">
          <div className="daily-header-row">
            <span className={`diff-tag ${getDiffClass(daily.difficulty)}`}>
              {daily.difficulty || "Medium"}
            </span>
            <span className="daily-date">{daily.date || "Today"}</span>
          </div>
          <h3 className="daily-title">
            {daily.questionFrontendId ? `${daily.questionFrontendId}. ` : ""}{daily.questionTitle || "Daily Problem"}
          </h3>
        </div>

        <a
          href={problemUrl}
          target="_blank"
          rel="noreferrer"
          className="solve-daily-btn"
        >
          Solve Problem &rarr;
        </a>
      </div>
    </div>
  );
}

export default DailyChallengeCard;
