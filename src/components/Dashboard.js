import React, { useState, useEffect } from "react";
import UserProfileCard from "./UserProfileCard";
import VisualMetricsGrid from "./VisualMetricsGrid";
import ProgressJourney from "./ProgressJourney";
import SubmissionHeatmap from "./SubmissionHeatmap";
import AdvancedAnalytics from "./AdvancedAnalytics";
import AchievementBadges from "./AchievementBadges";
import GoalTracker from "./GoalTracker";
import InterviewRoadmap from "./InterviewRoadmap";
import SmartRecommendations from "./SmartRecommendations";
import RecentSubmissions from "./RecentSubmissions";
import DailyChallengeCard from "./DailyChallengeCard";
import AddProblem from "./AddProblem";
import ProblemList from "./ProblemList";

function Dashboard({ userData, manualProblems, addManualProblem, deleteManualProblem, onRefresh }) {
  // Focus Mode state: "all" | "daily" | "interview" | "competitive"
  const [focusMode, setFocusMode] = useState(() => {
    return localStorage.getItem("leetcode_focus_mode") || "all";
  });

  // Active view tab: "overview" | "analytics" | "roadmap" | "achievements"
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    localStorage.setItem("leetcode_focus_mode", focusMode);
  }, [focusMode]);

  if (!userData) return null;

  const {
    totalSolved = 0,
    submissionCalendar,
    submissions,
    dailyChallenge
  } = userData;

  return (
    <div className="dashboard-container">
      {/* GAMING PROFILE HERO HEADER */}
      <UserProfileCard userData={userData} onRefresh={onRefresh} />

      {/* DASHBOARD TOOLBAR & FOCUS MODES */}
      <div className="dashboard-toolbar glass-card">
        <div className="toolbar-left">
          <span className="toolbar-label">Focus Mode:</span>
          <div className="focus-pills-group">
            <button
              className={`focus-pill ${focusMode === "all" ? "active" : ""}`}
              onClick={() => setFocusMode("all")}
            >
              🌟 All Metrics
            </button>
            <button
              className={`focus-pill ${focusMode === "daily" ? "active" : ""}`}
              onClick={() => setFocusMode("daily")}
            >
              🔥 Daily Practice
            </button>
            <button
              className={`focus-pill ${focusMode === "interview" ? "active" : ""}`}
              onClick={() => setFocusMode("interview")}
            >
              🎯 Interview Prep
            </button>
            <button
              className={`focus-pill ${focusMode === "competitive" ? "active" : ""}`}
              onClick={() => setFocusMode("competitive")}
            >
              🏆 Competitive Coding
            </button>
          </div>
        </div>

        <div className="toolbar-tabs">
          <button
            className={`view-tab ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            Dashboard
          </button>
          <button
            className={`view-tab ${activeTab === "analytics" ? "active" : ""}`}
            onClick={() => setActiveTab("analytics")}
          >
            Analytics & Charts
          </button>
          <button
            className={`view-tab ${activeTab === "roadmap" ? "active" : ""}`}
            onClick={() => setActiveTab("roadmap")}
          >
            Interview Roadmap
          </button>
          <button
            className={`view-tab ${activeTab === "achievements" ? "active" : ""}`}
            onClick={() => setActiveTab("achievements")}
          >
            Trophies & Badges
          </button>
        </div>
      </div>

      {/* VIEW TAB: OVERVIEW */}
      {activeTab === "overview" && (
        <>
          {/* DAILY CHALLENGE BANNER */}
          {(focusMode === "all" || focusMode === "daily") && dailyChallenge && (
            <DailyChallengeCard daily={dailyChallenge} />
          )}

          {/* VISUAL PROGRESS METRICS GRID */}
          <VisualMetricsGrid userData={userData} />

          {/* LEVEL PROGRESSION JOURNEY */}
          <ProgressJourney totalSolved={totalSolved} />

          {/* AI INSIGHTS & SMART RECOMMENDATIONS */}
          {(focusMode === "all" || focusMode === "interview" || focusMode === "daily") && (
            <SmartRecommendations userData={userData} />
          )}

          {/* GOAL TRACKER */}
          {(focusMode === "all" || focusMode === "interview") && (
            <GoalTracker userData={userData} />
          )}

          {/* 365-DAY HEATMAP */}
          {(focusMode === "all" || focusMode === "daily" || focusMode === "competitive") && (
            <SubmissionHeatmap calendarData={submissionCalendar} />
          )}

          {/* RECENT SUBMISSIONS & MANUAL TRACKER */}
          <div className="dashboard-grid-2col">
            <RecentSubmissions submissions={submissions} />

            <div className="side-column">
              <div className="manual-tracker-card glass-card">
                <h3>Personal Problem Logger</h3>
                <p className="card-subtitle">Add custom problems you want to practice or revise</p>
                <AddProblem addProblem={addManualProblem} />
                <ProblemList problems={manualProblems} deleteProblem={deleteManualProblem} />
              </div>
            </div>
          </div>
        </>
      )}

      {/* VIEW TAB: ANALYTICS & CHARTS */}
      {activeTab === "analytics" && (
        <AdvancedAnalytics userData={userData} />
      )}

      {/* VIEW TAB: INTERVIEW ROADMAP */}
      {activeTab === "roadmap" && (
        <InterviewRoadmap />
      )}

      {/* VIEW TAB: TROPHIES & BADGES */}
      {activeTab === "achievements" && (
        <AchievementBadges userData={userData} />
      )}
    </div>
  );
}

export default Dashboard;