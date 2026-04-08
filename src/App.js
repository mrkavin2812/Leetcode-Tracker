import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import AddProblem from "./components/AddProblem";
import ProblemList from "./components/ProblemList";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [problems, setProblems] = useState(() => {
    const saved = localStorage.getItem("problems");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("problems", JSON.stringify(problems));
  }, [problems]);

  const addProblem = (problem) => {
    setProblems([...problems, problem]);
  };

  const deleteProblem = (index) => {
    const updated = problems.filter((_, i) => i !== index);
    setProblems(updated);
  };

  return (
  <div className="container">
    <Navbar />
    <Dashboard problems={problems} />
    <AddProblem addProblem={addProblem} />
    <ProblemList problems={problems} deleteProblem={deleteProblem} />
  </div>
);
}



export default App;