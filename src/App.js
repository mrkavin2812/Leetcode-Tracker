import React, { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import WelcomeSync from "./components/WelcomeSync";
import Dashboard from "./components/Dashboard";
import SkeletonLoader from "./components/SkeletonLoader";
import { fetchLeetCodeUserData } from "./services/leetcodeService";
import "./App.css";

function App() {
  // Saved username from localStorage
  const [username, setUsername] = useState(() => {
    return localStorage.getItem("leetcode_username") || "";
  });

  // Cached user data & manual problems
  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem("leetcode_user_data");
    return saved ? JSON.parse(saved) : null;
  });

  const [manualProblems, setManualProblems] = useState(() => {
    const saved = localStorage.getItem("problems");
    return saved ? JSON.parse(saved) : [];
  });

  const [loading, setLoading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [error, setError] = useState(null);

  // Sync user data function
  const loadUserData = useCallback(async (userHandle, showFullLoading = false) => {
    if (!userHandle) return;
    if (showFullLoading) setLoading(true);
    setIsSyncing(true);
    setError(null);

    try {
      const data = await fetchLeetCodeUserData(userHandle);
      setUserData(data);
      localStorage.setItem("leetcode_user_data", JSON.stringify(data));
      localStorage.setItem("leetcode_username", userHandle);
    } catch (err) {
      console.error("Failed to load user data:", err);
      setError("Could not refresh data from LeetCode. Showing cached statistics.");
    } finally {
      setLoading(false);
      setIsSyncing(false);
    }
  }, []);

  // On initial mount for returning users: auto refresh latest data silently
  useEffect(() => {
    if (username) {
      const hasCached = !!localStorage.getItem("leetcode_user_data");
      loadUserData(username, !hasCached);
    }
  }, [username, loadUserData]);

  // Persist manual logged problems
  useEffect(() => {
    localStorage.setItem("problems", JSON.stringify(manualProblems));
  }, [manualProblems]);

  // Handle successful login/sync from WelcomeSync screen
  const handleSyncSuccess = (syncedUsername, fetchedData) => {
    setUsername(syncedUsername);
    setUserData(fetchedData);
    localStorage.setItem("leetcode_username", syncedUsername);
    localStorage.setItem("leetcode_user_data", JSON.stringify(fetchedData));
  };

  // Switch user / logout
  const handleSwitchUser = () => {
    setUsername("");
    setUserData(null);
    localStorage.removeItem("leetcode_username");
    localStorage.removeItem("leetcode_user_data");
  };

  // Manual refresh
  const handleRefresh = () => {
    if (username) {
      loadUserData(username, false);
    }
  };

  const addManualProblem = (problem) => {
    setManualProblems([...manualProblems, problem]);
  };

  const deleteManualProblem = (index) => {
    const updated = manualProblems.filter((_, i) => i !== index);
    setManualProblems(updated);
  };

  return (
    <div className="app-root">
      <Navbar
        username={username}
        onSwitchUser={handleSwitchUser}
        onRefresh={handleRefresh}
        isSyncing={isSyncing}
      />

      <main className="main-content">
        {!username ? (
          <WelcomeSync onSyncSuccess={handleSyncSuccess} />
        ) : loading && !userData ? (
          <SkeletonLoader />
        ) : (
          <>
            {error && (
              <div className="toast-warning">
                <span>⚠️ {error}</span>
                <button onClick={() => setError(null)}>✕</button>
              </div>
            )}
            <Dashboard
              userData={userData}
              manualProblems={manualProblems}
              addManualProblem={addManualProblem}
              deleteManualProblem={deleteManualProblem}
              onRefresh={handleRefresh}
            />
          </>
        )}
      </main>
    </div>
  );
}

export default App;