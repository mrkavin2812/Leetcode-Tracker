import React, { useState } from "react";
import { validateUsername, fetchLeetCodeUserData } from "../services/leetcodeService";

function WelcomeSync({ onSyncSuccess }) {
  const [usernameInput, setUsernameInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = usernameInput.trim();
    if (!cleanName) {
      setError("Please enter a valid LeetCode handle.");
      return;
    }

    setError("");
    setLoading(true);
    setStatusMessage("Validating username on LeetCode...");

    try {
      // 1. Validate username
      const validation = await validateUsername(cleanName);
      if (!validation.valid) {
        setError(validation.error || "LeetCode user not found. Check the spelling.");
        setLoading(false);
        setStatusMessage("");
        return;
      }

      // 2. Fetch user data
      setStatusMessage("Fetching latest solved stats & activity...");
      const userData = await fetchLeetCodeUserData(cleanName);

      // 3. Save locally & sync success
      setStatusMessage("Sync complete! Launching dashboard...");
      setTimeout(() => {
        onSyncSuccess(cleanName, userData);
      }, 400);

    } catch (err) {
      console.error("Sync error:", err);
      setError(err.message || "Failed to sync LeetCode profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="welcome-container">
      <div className="welcome-card glass-card">
        <div className="brand-header">
          <div className="logo-badge">⚡</div>
          <h1 className="welcome-title">Welcome to <span className="brand-accent">LeetTrack</span></h1>
          <p className="welcome-subtitle">
            Track your LeetCode journey, submission streak, difficulty breakdown & contest rating in real time.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="sync-form">
          <label htmlFor="leetcode-username-input" className="input-label">
            Enter your LeetCode Username
          </label>
          <div className="input-group">
            <div className="input-wrapper">
              <span className="input-icon">👤</span>
              <input
                id="leetcode-username-input"
                type="text"
                className="username-input"
                placeholder="e.g. lee215, tourist, neal_wu"
                value={usernameInput}
                onChange={(e) => {
                  setUsernameInput(e.target.value);
                  if (error) setError("");
                }}
                disabled={loading}
                autoFocus
              />
            </div>
            <button
              id="sync-submit-btn"
              type="submit"
              className="sync-button"
              disabled={loading || !usernameInput.trim()}
            >
              {loading ? (
                <span className="button-loader">
                  <span className="spinner"></span> Syncing...
                </span>
              ) : (
                <span>Sync Profile &rarr;</span>
              )}
            </button>
          </div>

          {error && <div className="error-message">⚠️ {error}</div>}
          {statusMessage && !error && <div className="status-message">✨ {statusMessage}</div>}
        </form>

        <div className="feature-grid">
          <div className="feature-item">
            <span className="feature-icon">📊</span>
            <div>
              <h4>Live Solved Metrics</h4>
              <p>Easy, Medium, Hard breakdown & acceptance rate</p>
            </div>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🔥</span>
            <div>
              <h4>Streak & Heatmap</h4>
              <p>Track your submission calendar & active days</p>
            </div>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🏆</span>
            <div>
              <h4>Contest Ratings</h4>
              <p>Global rankings, rating graphs & badges</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WelcomeSync;
