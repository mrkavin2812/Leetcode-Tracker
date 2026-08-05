/**
 * Engine to calculate AI insights, achievements, pacing projections, and topic analytics from live LeetCode user statistics.
 */

// Calculate AI Insights from real userData
export const generateAIInsights = (userData) => {
  if (!userData) return [];

  const {
    totalSolved,
    easySolved,
    mediumSolved,
    hardSolved,
    streak,
    solvedThisWeek,
    solvedThisMonth,
    acceptanceRate,
    contest,
    languages
  } = userData;

  const insights = [];

  // 1. Momentum & Pace Insight
  const weeklyPace = solvedThisWeek || Math.round(solvedThisMonth / 4.3);
  if (weeklyPace > 0) {
    const nextMilestone = totalSolved < 100 ? 100 : totalSolved < 300 ? 300 : totalSolved < 500 ? 500 : totalSolved < 1000 ? 1000 : Math.ceil((totalSolved + 100) / 100) * 100;
    const remaining = nextMilestone - totalSolved;
    const daysNeeded = Math.ceil((remaining / (weeklyPace / 7)));

    insights.push({
      id: "pace",
      type: "projection",
      icon: "⚡",
      title: "Target Milestone Projection",
      description: `At your current pace of ${weeklyPace} problems/week, you will reach ${nextMilestone} total solved in approximately ${daysNeeded} days.`,
      highlight: `${daysNeeded} days to ${nextMilestone} solved`
    });
  }

  // 2. Difficulty Ratio Insight
  const total = totalSolved || 1;
  const mediumRatio = Math.round((mediumSolved / total) * 100);
  const hardRatio = Math.round((hardSolved / total) * 100);

  if (mediumRatio >= 45) {
    insights.push({
      id: "diff-balance",
      type: "strength",
      icon: "🎯",
      title: "Strong Medium Problem Mastery",
      description: `${mediumRatio}% of your total solved problems are Medium difficulty, showing solid algorithmic problem-solving ability.`,
      highlight: `${mediumRatio}% Medium ratio`
    });
  } else if (easySolved > mediumSolved * 2) {
    insights.push({
      id: "diff-balance",
      type: "recommendation",
      icon: "🚀",
      title: "Time to Shift to Medium Problems",
      description: "You have a high proportion of Easy problems solved. Focus more on Medium problems to accelerate technical interview readiness.",
      highlight: "Focus on Mediums"
    });
  }

  if (hardSolved >= 25) {
    insights.push({
      id: "hard-mastery",
      type: "achievement",
      icon: "🔥",
      title: "Advanced Problem Solver",
      description: `You have solved ${hardSolved} Hard difficulty problems (${hardRatio}% of total), placing you in top candidate tiers for FAANG/Big-Tech interviews.`,
      highlight: `${hardSolved} Hard problems`
    });
  }

  // 3. Streak & Consistency Insight
  if (streak >= 7) {
    insights.push({
      id: "streak-insight",
      type: "streak",
      icon: "🔥",
      title: "Exceptional Daily Consistency",
      description: `You are on a ${streak}-day active submission streak! Consistency is the #1 predictor of success in coding interviews.`,
      highlight: `${streak}-day active streak`
    });
  } else if (streak === 0 && totalSolved > 0) {
    insights.push({
      id: "streak-insight",
      type: "warning",
      icon: "💡",
      title: "Reignite Your Streak",
      description: "You don't have an active streak today. Solving 1 problem today will restart your daily momentum!",
      highlight: "Solve 1 problem today"
    });
  }

  // 4. Acceptance Rate & Accuracy
  if (acceptanceRate !== null && acceptanceRate !== undefined) {
    const acc = parseFloat(acceptanceRate);
    if (acc >= 65) {
      insights.push({
        id: "accuracy",
        type: "strength",
        icon: "🧠",
        title: "High Submission Accuracy",
        description: `Your acceptance rate is ${acc}%, indicating clean code execution and thoughtful edge-case handling before submission.`,
        highlight: `${acc}% Acceptance Rate`
      });
    } else if (acc < 45 && acc > 0) {
      insights.push({
        id: "accuracy",
        type: "improvement",
        icon: "⚠️",
        title: "Edge Case & Logic Double-Check",
        description: `Your acceptance rate is ${acc}%. Practice testing edge cases locally before submitting to reduce submission penalties.`,
        highlight: "Test before submit"
      });
    }
  }

  // 5. Contest Performance Insight
  if (contest && contest.rating) {
    insights.push({
      id: "contest-insight",
      type: "contest",
      icon: "🏆",
      title: "Contest Rating & Ranking",
      description: `Your contest rating is ${contest.rating} (${contest.badge || 'Competitor'}). You have attended ${contest.attended} official LeetCode contests.`,
      highlight: `${contest.rating} Contest Rating`
    });
  }

  // 6. Language Diversity Insight
  if (languages && languages.length >= 2) {
    const topLang = languages[0]?.languageName || "code";
    insights.push({
      id: "languages",
      type: "polyglot",
      icon: "🌐",
      title: "Multi-Language Capability",
      description: `Primary language is ${topLang}. You have submitted solutions across ${languages.length} programming languages.`,
      highlight: `${languages.length} Languages`
    });
  }

  return insights;
};

// Calculate Badges & Achievements
export const calculateAchievements = (userData) => {
  if (!userData) return [];

  const {
    totalSolved = 0,
    mediumSolved = 0,
    hardSolved = 0,
    streak = 0,
    totalActiveDays = 0,
    contest = null,
    languages = []
  } = userData;

  const badges = [
    {
      id: "first_steps",
      title: "First Steps",
      tier: "Bronze",
      icon: "🌱",
      description: "Solve your first 10 LeetCode problems",
      unlocked: totalSolved >= 10,
      progress: Math.min(totalSolved, 10),
      max: 10
    },
    {
      id: "explorer",
      title: "Explorer",
      tier: "Silver",
      icon: "🥉",
      description: "Solve 100 total problems",
      unlocked: totalSolved >= 100,
      progress: Math.min(totalSolved, 100),
      max: 100
    },
    {
      id: "dsa_master",
      title: "DSA Master",
      tier: "Gold",
      icon: "🥇",
      description: "Solve 300 total problems",
      unlocked: totalSolved >= 300,
      progress: Math.min(totalSolved, 300),
      max: 300
    },
    {
      id: "grandmaster",
      title: "Grandmaster",
      tier: "Diamond",
      icon: "🚀",
      description: "Solve 500+ total problems",
      unlocked: totalSolved >= 500,
      progress: Math.min(totalSolved, 500),
      max: 500
    },
    {
      id: "medium_hunter",
      title: "Medium Hunter",
      tier: "Silver",
      icon: "🎯",
      description: "Solve 50 Medium difficulty problems",
      unlocked: mediumSolved >= 50,
      progress: Math.min(mediumSolved, 50),
      max: 50
    },
    {
      id: "hardcore_slayer",
      title: "Hardcore Slayer",
      tier: "Gold",
      icon: "⚡",
      description: "Solve 25 Hard difficulty problems",
      unlocked: hardSolved >= 25,
      progress: Math.min(hardSolved, 25),
      max: 25
    },
    {
      id: "streak_warrior_7",
      title: "Week Warrior",
      tier: "Bronze",
      icon: "🔥",
      description: "Maintain a 7-day active submission streak",
      unlocked: streak >= 7 || totalActiveDays >= 7,
      progress: Math.min(Math.max(streak, totalActiveDays), 7),
      max: 7
    },
    {
      id: "streak_master_30",
      title: "Streak Master",
      tier: "Gold",
      icon: "🌟",
      description: "Maintain a 30-day active submission streak",
      unlocked: streak >= 30,
      progress: Math.min(streak, 30),
      max: 30
    },
    {
      id: "contest_fighter",
      title: "Contest Fighter",
      tier: "Gold",
      icon: "🏆",
      description: "Participate in official LeetCode contests",
      unlocked: !!(contest && contest.attended > 0),
      progress: contest ? Math.min(contest.attended, 5) : 0,
      max: 5
    },
    {
      id: "polyglot",
      title: "Polyglot Coder",
      tier: "Silver",
      icon: "🌐",
      description: "Solve problems in 2+ programming languages",
      unlocked: languages.length >= 2,
      progress: Math.min(languages.length, 2),
      max: 2
    }
  ];

  return badges;
};

// Calculate Smart Recommendations
export const generateSmartRecommendations = (userData) => {
  if (!userData) return [];

  const { easySolved = 0, mediumSolved = 0, hardSolved = 0 } = userData;
  const recommendations = [];

  if (easySolved < 30) {
    recommendations.push({
      topic: "Core Fundamentals & Arrays",
      reason: "Build speed on basic data structures before attempting complex algorithms.",
      difficulty: "Easy",
      problems: [
        { title: "Two Sum", slug: "two-sum", difficulty: "Easy" },
        { title: "Contains Duplicate", slug: "contains-duplicate", difficulty: "Easy" },
        { title: "Valid Anagram", slug: "valid-anagram", difficulty: "Easy" }
      ]
    });
  }

  if (mediumSolved < 50) {
    recommendations.push({
      topic: "Two Pointers & Sliding Window",
      reason: "Crucial pattern for array/string interview problems at top tech companies.",
      difficulty: "Medium",
      problems: [
        { title: "3Sum", slug: "3sum", difficulty: "Medium" },
        { title: "Container With Most Water", slug: "container-with-most-water", difficulty: "Medium" },
        { title: "Longest Substring Without Repeating Characters", slug: "longest-substring-without-repeating-characters", difficulty: "Medium" }
      ]
    });
  }

  recommendations.push({
    topic: "Tree & Graph Traversals (BFS / DFS)",
    reason: "Essential for coding interviews and technical assessments.",
    difficulty: "Medium",
    problems: [
      { title: "Binary Tree Level Order Traversal", slug: "binary-tree-level-order-traversal", difficulty: "Medium" },
      { title: "Number of Islands", slug: "number-of-islands", difficulty: "Medium" },
      { title: "Course Schedule", slug: "course-schedule", difficulty: "Medium" }
    ]
  });

  recommendations.push({
    topic: "Dynamic Programming Foundations",
    reason: "Mastering 1D & 2D DP pattern recognition.",
    difficulty: hardSolved > 10 ? "Hard" : "Medium",
    problems: [
      { title: "Climbing Stairs", slug: "climbing-stairs", difficulty: "Easy" },
      { title: "Coin Change", slug: "coin-change", difficulty: "Medium" },
      { title: "Longest Increasing Subsequence", slug: "longest-increasing-subsequence", difficulty: "Medium" }
    ]
  });

  return recommendations;
};
