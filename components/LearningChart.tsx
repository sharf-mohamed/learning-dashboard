"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { day: "Mon", hours: 2 },
  { day: "Tue", hours: 3 },
  { day: "Wed", hours: 4 },
  { day: "Thu", hours: 3 },
  { day: "Fri", hours: 5 },
  { day: "Sat", hours: 4 },
  { day: "Sun", hours: 6 },
];

export default function LearningChart() {
  return (
    <div className="chart-card">
      <h3 className="chart-title">Weekly Learning Activity</h3>

      <div style={{ width: "100%", height: 280 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
           <Line
  type="monotone"
  dataKey="hours"
  stroke="#6f55ff"
  strokeWidth={3}
  dot={{ r: 4 }}
  activeDot={{ r: 6 }}
/>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}