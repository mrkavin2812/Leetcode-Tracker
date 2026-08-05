import React, { useState } from "react";

function SubmissionHeatmap({ calendarData }) {
  const [hoverInfo, setHoverInfo] = useState(null);
  const calendarMap = calendarData || {};
  const today = new Date();

  // Normalize timestamps into YYYY-MM-DD
  const normalizedMap = {};
  let totalYearSubmissions = 0;
  let activeDaysInYear = 0;

  Object.entries(calendarMap).forEach(([tsStr, count]) => {
    const ts = parseInt(tsStr, 10) * 1000;
    const dateObj = new Date(ts);
    const dateKey = dateObj.toISOString().split("T")[0];
    normalizedMap[dateKey] = (normalizedMap[dateKey] || 0) + count;
    totalYearSubmissions += count;
    if (count > 0) activeDaysInYear++;
  });

  // Generate last 365 days (52 weeks)
  const days = [];
  const monthsHeader = [];
  let currentMonthStr = "";

  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateKey = d.toISOString().split("T")[0];
    const count = normalizedMap[dateKey] || 0;
    const monthName = d.toLocaleDateString("en-US", { month: "short" });

    if (monthName !== currentMonthStr) {
      monthsHeader.push({ month: monthName, index: days.length });
      currentMonthStr = monthName;
    }

    days.push({
      date: dateKey,
      count: count,
      dayOfWeek: d.getDay(),
      formattedDate: d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    });
  }

  const getHeatmapColor = (count) => {
    if (count === 0) return "#1e293b";
    if (count <= 2) return "#0e4429";
    if (count <= 5) return "#006d32";
    if (count <= 9) return "#26a641";
    return "#39d353";
  };

  return (
    <div className="heatmap-card glass-card">
      <div className="card-header">
        <div>
          <h3>365-Day Contribution Heatmap</h3>
          <p className="card-subtitle">
            {totalYearSubmissions} submissions across {activeDaysInYear} active days in the past year
          </p>
        </div>
        <div className="heatmap-legend">
          <span>Less</span>
          <span className="legend-box" style={{ background: "#1e293b" }}></span>
          <span className="legend-box" style={{ background: "#0e4429" }}></span>
          <span className="legend-box" style={{ background: "#006d32" }}></span>
          <span className="legend-box" style={{ background: "#26a641" }}></span>
          <span className="legend-box" style={{ background: "#39d353" }}></span>
          <span>More</span>
        </div>
      </div>

      <div className="heatmap-scroll-wrapper">
        <div className="heatmap-months-row">
          {monthsHeader.map((m, idx) => (
            <span key={idx} className="month-label">
              {m.month}
            </span>
          ))}
        </div>

        <div className="heatmap-grid full-year-grid">
          {days.map((day, idx) => (
            <div
              key={idx}
              className="heatmap-cell"
              style={{ backgroundColor: getHeatmapColor(day.count) }}
              onMouseEnter={() => setHoverInfo(`${day.count} submissions on ${day.formattedDate}`)}
              onMouseLeave={() => setHoverInfo(null)}
              title={`${day.count} submissions on ${day.formattedDate}`}
            />
          ))}
        </div>
      </div>

      <div className="heatmap-footer-row">
        <span className="hover-info-text">
          {hoverInfo ? `📌 ${hoverInfo}` : "Hover over cells for daily breakdown"}
        </span>
        <div className="heatmap-quick-stats">
          <span>Active Days: <strong>{activeDaysInYear}d</strong></span>
          <span>Total Solved: <strong>{totalYearSubmissions}</strong></span>
        </div>
      </div>
    </div>
  );
}

export default SubmissionHeatmap;
