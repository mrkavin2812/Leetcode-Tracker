/**
 * Service to fetch LeetCode data from public endpoints with fallback options.
 */

export const validateUsername = async (username) => {
  if (!username || !username.trim()) {
    return { valid: false, error: "Username cannot be empty." };
  }

  const cleanUsername = username.trim();
  try {
    const res = await fetch(`https://alfa-leetcode-api.onrender.com/userProfile/${cleanUsername}`);
    if (!res.ok) {
      // Try fallback
      return await validateUsernameFallback(cleanUsername);
    }
    const data = await res.json();
    if (data.errors && data.errors.length > 0) {
      return { valid: false, error: data.errors[0].message || "LeetCode user not found." };
    }
    if (data.totalSolved === undefined && !data.ranking) {
      return { valid: false, error: "User not found or profile is private." };
    }
    return { valid: true, data };
  } catch (err) {
    return await validateUsernameFallback(cleanUsername);
  }
};

const validateUsernameFallback = async (username) => {
  try {
    const res = await fetch(`https://leetcode-api-faisalshohag.vercel.app/${username}`);
    if (!res.ok) return { valid: false, error: "Unable to reach LeetCode service. Please check network." };
    const data = await res.json();
    if (data.errors && data.errors.length > 0) {
      return { valid: false, error: data.errors[0].message || "User not found." };
    }
    if (data.status === "error" || data.totalSolved === undefined) {
      return { valid: false, error: data.message || "User not found on LeetCode." };
    }
    return { valid: true, data };
  } catch (e) {
    return { valid: false, error: "Failed to connect to LeetCode API. Please try again." };
  }
};

export const fetchLeetCodeUserData = async (username) => {
  const cleanUsername = username.trim();

  // Primary API: Alfa LeetCode API
  const [profileRes, userRes, contestRes, subRes, calRes, dailyRes] = await Promise.allSettled([
    fetch(`https://alfa-leetcode-api.onrender.com/userProfile/${cleanUsername}`).then(r => r.ok ? r.json() : null),
    fetch(`https://alfa-leetcode-api.onrender.com/${cleanUsername}`).then(r => r.ok ? r.json() : null),
    fetch(`https://alfa-leetcode-api.onrender.com/${cleanUsername}/contest`).then(r => r.ok ? r.json() : null),
    fetch(`https://alfa-leetcode-api.onrender.com/${cleanUsername}/submission`).then(r => r.ok ? r.json() : null),
    fetch(`https://alfa-leetcode-api.onrender.com/${cleanUsername}/calendar`).then(r => r.ok ? r.json() : null),
    fetch(`https://alfa-leetcode-api.onrender.com/daily`).then(r => r.ok ? r.json() : null)
  ]);

  const profileData = profileRes.status === 'fulfilled' ? profileRes.value : null;
  const userInfo = userRes.status === 'fulfilled' ? userRes.value : null;
  const contestData = contestRes.status === 'fulfilled' ? contestRes.value : null;
  const subData = subRes.status === 'fulfilled' ? subRes.value : null;
  const calData = calRes.status === 'fulfilled' ? calRes.value : null;
  const dailyData = dailyRes.status === 'fulfilled' ? dailyRes.value : null;

  // Fallback check if profileData failed or has errors
  let fallbackData = null;
  if (!profileData || (profileData && profileData.errors)) {
    try {
      const fbRes = await fetch(`https://leetcode-api-faisalshohag.vercel.app/${cleanUsername}`);
      if (fbRes.ok) {
        fallbackData = await fbRes.json();
      }
    } catch (e) {
      console.warn('Fallback fetch failed:', e);
    }
  }

  const effectiveProfile = profileData && !profileData.errors ? profileData : (fallbackData || {});

  // Extract total submissions count & acceptance rate
  let totalSubmissionsCount = 0;
  if (effectiveProfile.totalSubmissions && Array.isArray(effectiveProfile.totalSubmissions)) {
    const allSub = effectiveProfile.totalSubmissions.find(s => s.difficulty === 'All');
    if (allSub) totalSubmissionsCount = allSub.submissions;
  }

  let acceptanceRate = null;
  if (effectiveProfile.acceptanceRate !== undefined && effectiveProfile.acceptanceRate !== null) {
    acceptanceRate = parseFloat(effectiveProfile.acceptanceRate).toFixed(1);
  } else if (totalSubmissionsCount > 0 && effectiveProfile.totalSolved) {
    acceptanceRate = ((effectiveProfile.totalSolved / totalSubmissionsCount) * 100).toFixed(1);
  }

  // Parse Submission Calendar
  let parsedCalendarMap = {};
  let streak = 0;
  let totalActiveDays = 0;

  if (calData && !calData.errors) {
    streak = calData.streak || 0;
    totalActiveDays = calData.totalActiveDays || 0;
    if (calData.submissionCalendar) {
      try {
        parsedCalendarMap = typeof calData.submissionCalendar === 'string'
          ? JSON.parse(calData.submissionCalendar)
          : calData.submissionCalendar;
      } catch (e) {
        parsedCalendarMap = {};
      }
    }
  } else if (fallbackData && fallbackData.submissionCalendar) {
    parsedCalendarMap = fallbackData.submissionCalendar;
  }

  // Calculate solved this week & month
  const nowInSec = Math.floor(Date.now() / 1000);
  const oneWeekSec = 7 * 24 * 60 * 60;
  const oneMonthSec = 30 * 24 * 60 * 60;

  let solvedThisWeek = 0;
  let solvedThisMonth = 0;

  Object.entries(parsedCalendarMap).forEach(([tsStr, count]) => {
    const ts = parseInt(tsStr, 10);
    const diff = nowInSec - ts;
    if (diff >= 0 && diff <= oneWeekSec) {
      solvedThisWeek += count;
    }
    if (diff >= 0 && diff <= oneMonthSec) {
      solvedThisMonth += count;
    }
  });

  // Calculate language distribution from recent submissions or user info
  const submissionsList = (subData && subData.submission) ? subData.submission : [];
  const languageCounts = {};
  submissionsList.forEach(sub => {
    if (sub.lang) {
      const l = sub.lang.toLowerCase();
      languageCounts[l] = (languageCounts[l] || 0) + 1;
    }
  });

  const languageList = Object.entries(languageCounts).map(([lang, count]) => ({
    languageName: lang,
    problemsSolved: count
  }));

  // Build clean result
  return {
    username: cleanUsername,
    name: (userInfo && userInfo.name) || (effectiveProfile.name) || cleanUsername,
    avatar: (userInfo && userInfo.avatar) || (effectiveProfile.avatar) || '',
    ranking: effectiveProfile.ranking || (userInfo && userInfo.ranking) || null,
    reputation: (userInfo && userInfo.reputation) || 0,

    totalSolved: effectiveProfile.totalSolved || 0,
    easySolved: effectiveProfile.easySolved || 0,
    mediumSolved: effectiveProfile.mediumSolved || 0,
    hardSolved: effectiveProfile.hardSolved || 0,

    totalQuestions: effectiveProfile.totalQuestions || 0,
    totalEasy: effectiveProfile.totalEasy || 0,
    totalMedium: effectiveProfile.totalMedium || 0,
    totalHard: effectiveProfile.totalHard || 0,

    totalSubmissions: totalSubmissionsCount,
    acceptanceRate: acceptanceRate,

    streak: streak,
    totalActiveDays: totalActiveDays,
    submissionCalendar: parsedCalendarMap,
    solvedThisWeek,
    solvedThisMonth,

    contest: (contestData && !contestData.errors && contestData.contestAttend > 0) ? {
      rating: Math.round(contestData.contestRating || 0),
      globalRanking: contestData.contestGlobalRanking || null,
      topPercentage: contestData.contestTopPercentage || null,
      badge: contestData.contestBadges ? contestData.contestBadges.name : null,
      attended: contestData.contestAttend || 0
    } : null,

    submissions: submissionsList,
    languages: languageList.length > 0 ? languageList : (userInfo && userInfo.skillTags ? userInfo.skillTags.map(t => ({ languageName: t, problemsSolved: 1 })) : []),
    skillTags: (userInfo && userInfo.skillTags) || [],
    dailyChallenge: (dailyData && !dailyData.errors) ? dailyData : null,
    lastSynced: new Date().toISOString()
  };
};
