import React from "react";
import { generateAIInsights, generateSmartRecommendations } from "../services/insightsEngine";

function SmartRecommendations({ userData }) {
  const insights = generateAIInsights(userData);
  const recommendations = generateSmartRecommendations(userData);

  return (
    <div className="recommendations-container">
      {/* AI INSIGHTS CARD */}
      <div className="ai-insights-card glass-card">
        <div className="card-header">
          <div>
            <h3>🤖 AI Algorithmic Insights</h3>
            <p className="card-subtitle">Personalized feedback generated directly from your live LeetCode data</p>
          </div>
        </div>

        <div className="insights-grid">
          {insights.map((insight) => (
            <div key={insight.id} className={`insight-card insight-${insight.type}`}>
              <div className="insight-top">
                <span className="insight-icon">{insight.icon}</span>
                <span className="insight-highlight">{insight.highlight}</span>
              </div>
              <h4>{insight.title}</h4>
              <p>{insight.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SMART RECOMMENDATIONS CARD */}
      <div className="smart-recs-card glass-card">
        <div className="card-header">
          <div>
            <h3>🎯 Smart Problem Recommendations</h3>
            <p className="card-subtitle">Recommended problem sets to practice based on your solving history</p>
          </div>
        </div>

        <div className="recs-grid">
          {recommendations.map((rec, idx) => (
            <div key={idx} className="rec-box">
              <div className="rec-header">
                <h4>{rec.topic}</h4>
                <span className={`diff-tag diff-${rec.difficulty.toLowerCase()}`}>
                  {rec.difficulty}
                </span>
              </div>
              <p className="rec-reason">{rec.reason}</p>

              <div className="rec-problems-list">
                {rec.problems.map((p, pIdx) => (
                  <a
                    key={pIdx}
                    href={`https://leetcode.com/problems/${p.slug}/`}
                    target="_blank"
                    rel="noreferrer"
                    className="rec-prob-link"
                  >
                    <span>{p.title}</span>
                    <span className="arrow">&rarr;</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SmartRecommendations;
