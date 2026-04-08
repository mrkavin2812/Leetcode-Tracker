import { PieChart, Pie, Cell, Tooltip } from "recharts";

function Dashboard({ problems }) {
  const easy = problems.filter(p => p.difficulty === "Easy").length;
  const medium = problems.filter(p => p.difficulty === "Medium").length;
  const hard = problems.filter(p => p.difficulty === "Hard").length;

  const data = [
    { name: "Easy", value: easy },
    { name: "Medium", value: medium },
    { name: "Hard", value: hard }
  ];

  return (
    <div className="dashboard">

      <div className="stats">
        <div className="stat-card easy-bg">
          <h3>{easy}</h3>
          <p>Easy</p>
        </div>

        <div className="stat-card medium-bg">
          <h3>{medium}</h3>
          <p>Medium</p>
        </div>

        <div className="stat-card hard-bg">
          <h3>{hard}</h3>
          <p>Hard</p>
        </div>
      </div>

      <div className="chart-card">
        <PieChart width={300} height={300}>
          <Pie data={data} dataKey="value" outerRadius={110}>
            <Cell fill="#00c853" />
            <Cell fill="#ffab00" />
            <Cell fill="#ff5252" />
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

    </div>
  );
}

export default Dashboard;