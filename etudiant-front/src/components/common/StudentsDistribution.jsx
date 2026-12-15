import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const COLORS = ["#CEC9FA", "#BDE6F2"];

function StudentsDistribution({ assigned = 0, unassigned = 0 }) {
  const data = [
    { name: "Assigned", value: assigned },
    { name: "Unassigned", value: unassigned },
  ];
  const total = assigned + unassigned;
  const percent = total ? Math.round((assigned / total) * 100) : 0;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3>Students distribution</h3>
          <p>Assignment overview</p>
        </div>
      </div>

      <div className="donut-chart">
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index]}
                  stroke="none"
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        <div className="donut-center">
          <h3>{percent}%</h3>
          <span>Assigned</span>
        </div>
      </div>

      <div className="chart-legend">
        <div>
          <span className="legend-dot lavender-dot"></span>
          Assigned
          <strong>{assigned}</strong>
        </div>

        <div>
          <span className="legend-dot blue-dot"></span>
          Unassigned
          <strong>{unassigned}</strong>
        </div>
      </div>
    </div>
  );
}

export default StudentsDistribution;