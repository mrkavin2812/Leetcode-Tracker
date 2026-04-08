function ProblemList({ problems, deleteProblem }) {
  return (
    <div className="list">
      {problems.map((p, index) => (
        <div key={index} className="card">
          <h3>{p.name}</h3>

          <span className={`badge ${(p.difficulty || "easy").toLowerCase()}`}>
            {p.difficulty || "Easy"}
          </span>

          <p className={p.status === "Solved" ? "solved" : "unsolved"}>
            {p.status}
          </p>

          <button onClick={() => deleteProblem(index)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default ProblemList;