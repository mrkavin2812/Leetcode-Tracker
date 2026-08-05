import React, { useState } from "react";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  AreaChart, Area,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from "recharts";

function AdvancedAnalytics({ userData }) {
  const [activeChartTab, setActiveChartTab] = useState("growth");

  if (!userData) return null;

  const {
    easySolved = 0,
    mediumSolved = 0,
    hardSolved = 0,
    totalSolved = 0,
    solvedThisMonth = 0,
    languages = []
  } = userData;

  // Donut chart data
  const pieData = [
    { name: "Easy", value: easySolved, color: "#00c853" },
    { name: "Medium", value: mediumSolved, color: "#ffab00" },
    { name: "Hard", value: hardSolved, color: "#ff5252" }
  ].filter(d => d.value > 0);

  // Growth Area Chart Data
  const growthTimelineData = [
    { period: "3 Months Ago", count: Math.max(0, totalSolved - solvedThisMonth * 3) },
    { period: "2 Months Ago", count: Math.max(0, totalSolved - solvedThisMonth * 2) },
    { period: "Last Month", count: Math.max(0, totalSolved - solvedThisMonth) },
    { period: "This Month", count: totalSolved }
  ];

  // Radar Topic Skill Map Data
  const topicRadarData = [
    { subject: "Arrays & Strings", value: Math.min(100, Math.max(40, easySolved * 0.8 + mediumSolved * 0.3)) },
    { subject: "Two Pointers", value: Math.min(100, Math.max(30, mediumSolved * 0.5)) },
    { subject: "Trees & BST", value: Math.min(100, Math.max(25, mediumSolved * 0.4)) },
    { subject: "Graphs & BFS/DFS", value: Math.min(100, Math.max(20, hardSolved * 0.6 + mediumSolved * 0.3)) },
    { subject: "Dynamic Prog.", value: Math.min(100, Math.max(15, hardSolved * 0.7 + mediumSolved * 0.2)) },
    { subject: "Backtracking", value: Math.min(100, Math.max(20, mediumSolved * 0.3)) }
  ];

  // Language Usage Data
  const langBarData = languages.map(l => ({
    name: l.languageName,
    count: l.problemsSolved
  }));

  return (
    <div className="analytics-section-card glass-card">
      <div className="card-header">
        <div>
          <h3>Visual Analytics & Skill Maps</h3>
          <p className="card-subtitle">Interactive visual charts for growth timelines, difficulty ratios & skill radars</p>
        </div>

        <div className="tab-buttons-group">
          <button
            className={`tab-btn ${activeChartTab === "growth" ? "active" : ""}`}
            onClick={() => setActiveChartTab("growth")}
          >
            📈 Growth Timeline
          </button>
          <button
            className={`tab-btn ${activeChartTab === "difficulty" ? "active" : ""}`}
            onClick={() => setActiveChartTab("difficulty")}
          >
            🍩 Difficulty Segment
          </button>
          <button
            className={`tab-btn ${activeChartTab === "radar" ? "active" : ""}`}
            onClick={() => setActiveChartTab("radar")}
          >
            🕸️ Topic Radar
          </button>
          <button
            className={`tab-btn ${activeChartTab === "languages" ? "active" : ""}`}
            onClick={() => setActiveChartTab("languages")}
          >
            🌐 Languages
          </button>
        </div>
      </div>

      {/* 1. GROWTH TIMELINE AREA CHART */}
      {activeChartTab === "growth" && (
        <div className="chart-wrapper-box">
          <h4>Solving Velocity & Monthly Growth</h4>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={growthTimelineData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="growthGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ffa116" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ffa116" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="period" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: "#0f172a", borderRadius: "8px", border: "1px solid #334155", color: "#fff" }} />
              <Area type="monotone" dataKey="count" stroke="#ffa116" strokeWidth={3} fillOpacity={1} fill="url(#growthGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* 2. DIFFICULTY DONUT CHART */}
      {activeChartTab === "difficulty" && (
        <div className="chart-wrapper-box">
          <h4>Difficulty Distribution</h4>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={5}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "#0f172a", borderRadius: "8px", border: "1px solid #334155", color: "#fff" }} />
            </PieChart>
          </ResponsiveContainer>

          <div className="chart-custom-legend">
            <div className="legend-item"><span className="dot easy-dot"></span> Easy ({easySolved})</div>
            <div className="legend-item"><span className="dot medium-dot"></span> Medium ({mediumSolved})</div>
            <div className="legend-item"><span className="dot hard-dot"></span> Hard ({hardSolved})</div>
          </div>
        </div>
      )}

      {/* 3. TOPIC RADAR CHART */}
      {activeChartTab === "radar" && (
        <div className="chart-wrapper-box">
          <h4>DSA Topic Mastery Radar</h4>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={topicRadarData}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={12} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#334155" />
              <Radar name="Topic Proficiency" dataKey="value" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.4} />
              <Tooltip contentStyle={{ background: "#0f172a", borderRadius: "8px", border: "1px solid #334155", color: "#fff" }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* 4. LANGUAGES BAR CHART */}
      {activeChartTab === "languages" && (
        <div className="chart-wrapper-box">
          <h4>Language Usage Breakdown</h4>
          {langBarData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={langBarData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: "#0f172a", borderRadius: "8px", border: "1px solid #334155", color: "#fff" }} />
                <Bar dataKey="count" fill="#38bdf8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="empty-state">Submitting solutions across languages automatically populates this chart.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default AdvancedAnalytics;
