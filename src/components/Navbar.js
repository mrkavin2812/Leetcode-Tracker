import React from "react";

function Navbar({ username, onSwitchUser, onRefresh, isSyncing }) {
  return (
    <header className="navbar glass-nav">
      <div className="nav-brand">
        <span className="brand-logo">⚡</span>
        <span className="brand-name">LeetTrack</span>
      </div>

      {username && (
        <div className="nav-controls">
          <div className="user-pill" title={`Active user: ${username}`}>
            <span className="online-indicator"></span>
            <span className="user-handle">@{username}</span>
          </div>

          <button
            onClick={onRefresh}
            className="nav-btn btn-refresh"
            disabled={isSyncing}
            title="Refresh LeetCode Stats"
          >
            {isSyncing ? "⏳ Syncing..." : "🔄 Sync"}
          </button>

          <button
            onClick={onSwitchUser}
            className="nav-btn btn-switch"
            title="Switch LeetCode Username"
          >
            Switch User
          </button>
        </div>
      )}
    </header>
  );
}

export default Navbar;