"use client";

import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Props {
  data: any[];
}

export default function PerformanceChart({
  data,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-5">
        Performance Progress
      </h2>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <LineChart data={data}>
          <XAxis dataKey="attemptNo" />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="percentage"
            stroke="#2563eb"
          />
        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}