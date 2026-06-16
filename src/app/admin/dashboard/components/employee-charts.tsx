// components/EmployeeChart.jsx
'use client'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", employees: 100 },
  { month: "Feb", employees: 150 },
  { month: "Mar", employees: 210 },
  { month: "Apr", employees: 290 },
  { month: "May", employees: 340 },
  { month: "Jun", employees: 420 },
];

function EmployeeChart() {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h2 className="font-bold mb-5">Employee Growth</h2>

      <div className="h-80">
        <ResponsiveContainer>
          <LineChart data={data}>
            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line dataKey="employees" type="monotone" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default EmployeeChart;