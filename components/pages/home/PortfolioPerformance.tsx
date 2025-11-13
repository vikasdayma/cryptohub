"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { Card, CardHeader, CardContent } from "@/components/ui/card";

// Line chart data type
interface PerformancePoint {
  date: string;
  value: number;      // Your portfolio
  avg: number;        // Average user
  top: number;        // Top performers
  low: number;        // Worst performers
}

interface PortfolioPerformanceProps {
  title?: string;
  amount?: string;
  change?: string;
  data?: PerformancePoint[];
}

// ⭐ Demo dataset (replace with API)
//
// Your portfolio rises aggressively
// Average grows normally
// Top performers explode
// Worst performers stay flat
const sampleData: PerformancePoint[] = [
  { date: "Jan", value: 20000, avg: 9000,  top: 15000, low: 7000 },
  { date: "Feb", value: 14800, avg: 11000, top: 17600, low: 7500 },
  { date: "Mar", value: 15900, avg: 12300, top: 19100, low: 7900 },
  { date: "Apr", value: 16300, avg: 13500, top: 21000, low: 8200 },
  { date: "May", value: 18700, avg: 14700, top: 23200, low: 8600 },
  { date: "Jun", value: 32240, avg: 15100, top: 39000, low: 8800 },
];

export default function PortfolioPerformance({
  title = "Portfolio Performance",
  amount = "$32,240.00",
  change = "↑ 15.2%",
  data = sampleData,
}: PortfolioPerformanceProps) {
  return (
    <Card className="bg-gradient-to-br from-[#0d1114] via-[#16191f] to-[#0c0f14]
      w-full rounded-2xl shadow-lg border border-[#1f2227] col-span-4">

      {/* HEADER */}
      <CardHeader className="flex flex-row justify-between items-center">
        <div>
          <div className="text-[#4affc3] font-bold text-lg">{title}</div>

          <div className="text-3xl font-bold text-white mt-1">
            {amount}
            <span className="text-[#4affc3] text-lg font-semibold ml-1">
              {change}
            </span>
          </div>
        </div>

        <span className="text-[#6f7880] text-xs">1D 7D 1M 6M Y ALL</span>
      </CardHeader>

      {/* CHART */}
      <CardContent className="pt-2 w-full">
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={data}>

            {/* GLOW FILTERS */}
            <defs>
              <filter id="glowStrong">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <filter id="glowSoft">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <XAxis
              dataKey="date"
              stroke="#6f7880"
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide />

            {/* 1️⃣ YOUR PORTFOLIO */}
            <Line
              type="monotone"
              dataKey="value"
              stroke="#39f3c7"
              strokeWidth={3}
              dot={false}
              filter="url(#glowStrong)"
            />

            {/* 2️⃣ AVERAGE USER */}
            <Line
              type="monotone"
              dataKey="avg"
              stroke="#9b5cff"
              strokeWidth={2}
              dot={false}
              strokeDasharray="5 5"
              filter="url(#glowSoft)"
            />

            {/* 3️⃣ TOP PERFORMERS */}
            <Line
              type="monotone"
              dataKey="top"
              stroke="#ffd86b"
              strokeWidth={3}
              dot={false}
              filter="url(#glowStrong)"
            />

            {/* 4️⃣ WORST PERFORMERS */}
            <Line
              type="monotone"
              dataKey="low"
              stroke="#ff5c5c"
              strokeWidth={2}
              dot={false}
              strokeDasharray="6 4"
              filter="url(#glowSoft)"
            />

            <Tooltip
              contentStyle={{
                background: "#0d1114",
                color: "#fff",
                borderRadius: 10,
                border: "1px solid #1f2227",
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
