"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

interface ComparePoint {
  time: string;
  you: number;
  average: number;
}

interface BalanceCompareChartProps {
  data: ComparePoint[];
}
const data = [
  { time: "10 PM", you: 2400, average: 2100 },
  { time: "11 PM", you: 200, average: 2200 },
  { time: "12 PM", you: 2900, average: 2400 },
  { time: "1 AM", you: 7100, average: 2600 },
  { time: "2 AM", you: 4400, average: 2800 },
  { time: "3 AM", you: 3600, average: 7000 },
  { time: "4 AM", you: 3900, average: 200 },
  { time: "5 AM", you: 4200, average: 3400 },
  { time: "6 AM", you: 4500, average: 3600 },
];

export default function BalanceCompareChart({  }: BalanceCompareChartProps) {
  return (
    <div className="bg-[#0f1317]/60 backdrop-blur-2xl p-8 rounded-3xl border border-[#20242f] shadow-xl mb-12">

      <h2 className="text-white text-xl font-semibold mb-4">Overview</h2>

      <div className="h-64 w-full">
        <ResponsiveContainer>
          <LineChart data={data}>

            {/* ==== Glow Effect Filter ==== */}
            <defs>
              <filter id="glow" height="200%" width="200%" x="-50%" y="-50%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <XAxis dataKey="time" stroke="#6f7880" />
            <YAxis hide />

            {/* ---- YOU ---- */}
            <Line
              type="monotone"
              dataKey="you"
              stroke="#A66BFF"
              strokeWidth={3}
              dot={false}
              filter="url(#glow)"
            />

            {/* ---- PLATFORM AVERAGE ---- */}
            <Line
              type="monotone"
              dataKey="average"
              stroke="#39f3c7"
              strokeWidth={3}
              dot={false}
              filter="url(#glow)"
            />

            <Tooltip
              contentStyle={{
                background: "#0f1113",
                borderRadius: "10px",
                border: "1px solid #1f2227",
                color: "#fff",
              }}
            />

            <Legend wrapperStyle={{ paddingTop: "10px" }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
