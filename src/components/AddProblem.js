import { useState } from "react";

function AddProblem({ addProblem }) {
  const [name, setName] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [status, setStatus] = useState("Solved");

  const handleSubmit = (e) => {
    e.preventDefault();
    addProblem({ name, difficulty, status });
    setName("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        placeholder="Problem Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <select onChange={(e) => setDifficulty(e.target.value)}>
        <option>Easy</option>
        <option>Medium</option>
        <option>Hard</option>
      </select>

      <select onChange={(e) => setStatus(e.target.value)}>
        <option>Solved</option>
        <option>Unsolved</option>
      </select>

      <button>Add</button>
    </form>
  );
}

export default AddProblem;