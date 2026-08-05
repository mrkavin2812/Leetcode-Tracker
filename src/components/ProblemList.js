import React from "react";

function ProblemList({ problems, deleteProblem }) {
  if (!problems || problems.length === 0) {
    return <p className="empty-manual-text">No custom target problems added yet.</p>;
  }

  const getDiffClass = (diff) => {
    if (!diff) return "badge-easy";
    const d = diff.toLowerCase();
    if (d === "medium") return "badge-medium";
    if (d === "hard") return "badge-hard";
    return "badge-easy";
  };

  return (
    <div className="manual-list">
      {problems.map((p, index) => (
        <div key={p.id || index} className="manual-item">
          <div className="manual-item-main">
            <span className="manual-item-name">{p.name}</span>
            <span className={`badge ${getDiffClass(p.difficulty)}`}>
              {p.difficulty || "Easy"}
            </span>
            <span className={`status-pill ${p.status === "Solved" ? "pill-solved" : "pill-revisit"}`}>
              {p.status}
            </span>
          </div>

          <button
            onClick={() => deleteProblem(index)}
            className="delete-manual-btn"
            title="Remove item"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProblemList;