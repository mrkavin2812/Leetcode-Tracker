import { useState } from "react";

function AddProblem({ addProblem }) {
  const [name, setName] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [status, setStatus] = useState("Solved");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addProblem({ name: name.trim(), difficulty, status, id: Date.now() });
    setName("");
  };

  return (
    <form onSubmit={handleSubmit} className="manual-add-form">
      <input
        type="text"
        className="manual-input"
        placeholder="Problem name / title..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <select
        className="manual-select"
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
      >
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>

      <select
        className="manual-select"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="Solved">Solved</option>
        <option value="Revisit">Revisit</option>
      </select>

      <button type="submit" className="manual-add-btn">
        + Add
      </button>
    </form>
  );
}

export default AddProblem;