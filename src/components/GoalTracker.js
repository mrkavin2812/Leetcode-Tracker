import React, { useState, useEffect } from "react";

function GoalTracker({ userData }) {
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem("leetcode_user_goals");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { }
    }
    // Default initial goals
    return [
      { id: 1, title: "Solve 300 Problems", targetType: "total", targetValue: 300 },
      { id: 2, title: "Reach 50 Mediums Solved", targetType: "medium", targetValue: 50 },
      { id: 3, title: "Maintain 30-Day Streak", targetType: "streak", targetValue: 30 }
    ];
  });

  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newType, setNewType] = useState("total");
  const [newValue, setNewValue] = useState(100);

  useEffect(() => {
    localStorage.setItem("leetcode_user_goals", JSON.stringify(goals));
  }, [goals]);

  // Calculate current progress for a goal
  const getGoalStats = (goal) => {
    if (!userData) return { current: 0, target: goal.targetValue, percent: 0, remaining: goal.targetValue, estDays: null };

    let current = 0;
    if (goal.targetType === "total") current = userData.totalSolved || 0;
    else if (goal.targetType === "easy") current = userData.easySolved || 0;
    else if (goal.targetType === "medium") current = userData.mediumSolved || 0;
    else if (goal.targetType === "hard") current = userData.hardSolved || 0;
    else if (goal.targetType === "streak") current = userData.streak || 0;

    const target = goal.targetValue;
    const remaining = Math.max(0, target - current);
    const percent = Math.min(100, Math.round((current / target) * 100));

    // Daily pace
    const dailyPace = (userData.solvedThisWeek || 0) / 7 || 1.5;
    const estDays = remaining > 0 ? Math.ceil(remaining / dailyPace) : 0;

    let estDateStr = "Achieved! 🎉";
    if (remaining > 0) {
      const targetDate = new Date();
      targetDate.setDate(targetDate.getDate() + estDays);
      estDateStr = targetDate.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
    }

    return { current, target, percent, remaining, estDays, estDateStr };
  };

  const handleAddGoal = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const newGoal = {
      id: Date.now(),
      title: newTitle.trim(),
      targetType: newType,
      targetValue: parseInt(newValue, 10) || 10
    };
    setGoals([...goals, newGoal]);
    setNewTitle("");
    setShowAddModal(false);
  };

  const handleDeleteGoal = (id) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  return (
    <div className="goal-tracker-card glass-card">
      <div className="card-header">
        <div>
          <h3>Goal Tracker</h3>
          <p className="card-subtitle">Set personal targets & track estimated completion dates</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="btn-secondary add-goal-btn">
          + Add Goal
        </button>
      </div>

      <div className="goals-grid">
        {goals.map((goal) => {
          const stats = getGoalStats(goal);
          return (
            <div key={goal.id} className="goal-item-card">
              <div className="goal-top-row">
                <h4 className="goal-title">{goal.title}</h4>
                <button onClick={() => handleDeleteGoal(goal.id)} className="delete-goal-icon" title="Delete goal">
                  ✕
                </button>
              </div>

              <div className="goal-progress-numbers">
                <span className="current-val">{stats.current}</span>
                <span className="slash">/</span>
                <span className="target-val">{stats.target}</span>
                <span className="percent-val">{stats.percent}%</span>
              </div>

              <div className="goal-progress-bar-bg">
                <div
                  className="goal-progress-bar-fill"
                  style={{ width: `${stats.percent}%` }}
                />
              </div>

              <div className="goal-footer-row">
                <span className="remaining-text">
                  {stats.remaining > 0 ? `${stats.remaining} remaining` : "Goal Reached!"}
                </span>
                <span className="est-date">
                  🎯 Est: {stats.estDateStr}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ADD GOAL MODAL */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content glass-card">
            <h3>Add New Coding Goal</h3>
            <form onSubmit={handleAddGoal} className="modal-form">
              <label>Goal Title</label>
              <input
                type="text"
                placeholder="e.g. Prepare for Google Interview"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />

              <div className="modal-row">
                <div>
                  <label>Metric Type</label>
                  <select value={newType} onChange={(e) => setNewType(e.target.value)}>
                    <option value="total">Total Solved</option>
                    <option value="medium">Medium Solved</option>
                    <option value="hard">Hard Solved</option>
                    <option value="easy">Easy Solved</option>
                    <option value="streak">Streak Days</option>
                  </select>
                </div>

                <div>
                  <label>Target Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" onClick={() => setShowAddModal(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="sync-button">
                  Save Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default GoalTracker;
