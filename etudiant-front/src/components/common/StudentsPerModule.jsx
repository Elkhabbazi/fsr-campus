import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function StudentsPerModule({ modules = [] }) {
  const data = modules.map((m) => ({
    name: m.code,
    students: m.etudiants.length,
  }));

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3>Students per module</h3>
          <p>Enrollment overview</p>
        </div>
      </div>

      <div className="bar-chart">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart
            data={data}
            margin={{ top: 15, right: 10, left: -20, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#EEEFF3"
            />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#858496", fontSize: 11 }}
            />

            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#858496", fontSize: 11 }}
            />

            <Tooltip />

            <Bar
              dataKey="students"
              fill="#CEC9FA"
              radius={[7, 7, 0, 0]}
              barSize={30}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default StudentsPerModule;