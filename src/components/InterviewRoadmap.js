import React, { useState, useEffect } from "react";

const DEFAULT_ROADMAP_TOPICS = [
  {
    id: "arrays_hashing",
    title: "Arrays & Hashing",
    description: "Frequency maps, prefix sums, hash sets & matrix manipulation.",
    problems: [
      { id: "a1", name: "Two Sum", slug: "two-sum", difficulty: "Easy" },
      { id: "a2", name: "Group Anagrams", slug: "group-anagrams", difficulty: "Medium" },
      { id: "a3", name: "Top K Frequent Elements", slug: "top-k-frequent-elements", difficulty: "Medium" },
      { id: "a4", name: "Product of Array Except Self", slug: "product-of-array-except-self", difficulty: "Medium" }
    ]
  },
  {
    id: "two_pointers",
    title: "Two Pointers & Sliding Window",
    description: "In-place subarray search, window expansion/shrink, target sum pairs.",
    problems: [
      { id: "p1", name: "Valid Palindrome", slug: "valid-palindrome", difficulty: "Easy" },
      { id: "p2", name: "3Sum", slug: "3sum", difficulty: "Medium" },
      { id: "p3", name: "Container With Most Water", slug: "container-with-most-water", difficulty: "Medium" },
      { id: "p4", name: "Longest Substring Without Repeating Characters", slug: "longest-substring-without-repeating-characters", difficulty: "Medium" }
    ]
  },
  {
    id: "linked_list",
    title: "Linked Lists",
    description: "Pointer reassignments, cycle detection, list merging & reversing.",
    problems: [
      { id: "l1", name: "Reverse Linked List", slug: "reverse-linked-list", difficulty: "Easy" },
      { id: "l2", name: "Merge Two Sorted Lists", slug: "merge-two-sorted-lists", difficulty: "Easy" },
      { id: "l3", name: "Reorder List", slug: "reorder-list", difficulty: "Medium" },
      { id: "l4", name: "Remove Nth Node From End", slug: "remove-nth-node-from-end-of-list", difficulty: "Medium" }
    ]
  },
  {
    id: "trees",
    title: "Trees & Binary Search Trees",
    description: "Recursion, Level order BFS, DFS traversals, BST validation & path sums.",
    problems: [
      { id: "t1", name: "Invert Binary Tree", slug: "invert-binary-tree", difficulty: "Easy" },
      { id: "t2", name: "Maximum Depth of Binary Tree", slug: "maximum-depth-of-binary-tree", difficulty: "Easy" },
      { id: "t3", name: "Binary Tree Level Order Traversal", slug: "binary-tree-level-order-traversal", difficulty: "Medium" },
      { id: "t4", name: "Validate Binary Search Tree", slug: "validate-binary-search-tree", difficulty: "Medium" }
    ]
  },
  {
    id: "graphs",
    title: "Graphs & Topological Sort",
    description: "Grid BFS/DFS, connected components, cycle detection & Dijkstra.",
    problems: [
      { id: "g1", name: "Number of Islands", slug: "number-of-islands", difficulty: "Medium" },
      { id: "g2", name: "Course Schedule", slug: "course-schedule", difficulty: "Medium" },
      { id: "g3", name: "Clone Graph", slug: "clone-graph", difficulty: "Medium" },
      { id: "g4", name: "Pacific Atlantic Water Flow", slug: "pacific-atlantic-water-flow", difficulty: "Medium" }
    ]
  },
  {
    id: "dp",
    title: "Dynamic Programming",
    description: "Memoization, Tabulation, 1D & 2D grid DP, knapsack patterns.",
    problems: [
      { id: "d1", name: "Climbing Stairs", slug: "climbing-stairs", difficulty: "Easy" },
      { id: "d2", name: "Coin Change", slug: "coin-change", difficulty: "Medium" },
      { id: "d3", name: "Longest Increasing Subsequence", slug: "longest-increasing-subsequence", difficulty: "Medium" },
      { id: "d4", name: "Word Break", slug: "word-break", difficulty: "Medium" }
    ]
  }
];

function InterviewRoadmap() {
  const [completedMap, setCompletedMap] = useState(() => {
    const saved = localStorage.getItem("interview_roadmap_progress");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem("interview_roadmap_progress", JSON.stringify(completedMap));
  }, [completedMap]);

  const toggleProblem = (probId) => {
    setCompletedMap(prev => ({
      ...prev,
      [probId]: !prev[probId]
    }));
  };

  // Calculate total progress
  let totalProblemsCount = 0;
  let completedCount = 0;

  DEFAULT_ROADMAP_TOPICS.forEach(topic => {
    topic.problems.forEach(p => {
      totalProblemsCount++;
      if (completedMap[p.id]) completedCount++;
    });
  });

  const overallPercent = Math.round((completedCount / totalProblemsCount) * 100);

  return (
    <div className="roadmap-card glass-card">
      <div className="card-header">
        <div>
          <h3>Interview Preparation Roadmap</h3>
          <p className="card-subtitle">Essential Data Structures & Algorithms topic mastery tracker</p>
        </div>
        <div className="roadmap-overall-progress">
          <div className="overall-percent">{overallPercent}%</div>
          <div className="overall-label">Roadmap Complete</div>
        </div>
      </div>

      <div className="roadmap-topics-list">
        {DEFAULT_ROADMAP_TOPICS.map((topic) => {
          const topicDone = topic.problems.filter(p => completedMap[p.id]).length;
          const topicPercent = Math.round((topicDone / topic.problems.length) * 100);

          return (
            <div key={topic.id} className="topic-accordion-box">
              <div className="topic-header-row">
                <div>
                  <h4>{topic.title}</h4>
                  <p className="topic-desc">{topic.description}</p>
                </div>
                <div className="topic-badge-progress">
                  <span>{topicDone} / {topic.problems.length}</span>
                  <div className="mini-progress-bg">
                    <div className="mini-progress-fill" style={{ width: `${topicPercent}%` }} />
                  </div>
                </div>
              </div>

              <div className="topic-problems-grid">
                {topic.problems.map((prob) => {
                  const isDone = !!completedMap[prob.id];
                  return (
                    <div
                      key={prob.id}
                      className={`roadmap-prob-item ${isDone ? "prob-completed" : ""}`}
                    >
                      <label className="checkbox-container">
                        <input
                          type="checkbox"
                          checked={isDone}
                          onChange={() => toggleProblem(prob.id)}
                        />
                        <span className="checkmark"></span>
                      </label>

                      <a
                        href={`https://leetcode.com/problems/${prob.slug}/`}
                        target="_blank"
                        rel="noreferrer"
                        className="roadmap-prob-link"
                      >
                        {prob.name}
                      </a>

                      <span className={`diff-tag diff-${prob.difficulty.toLowerCase()}`}>
                        {prob.difficulty}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default InterviewRoadmap;
