import { useState } from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

const paymentRanges = {
  D: [{ name: "Mon", value: 120 }, { name: "Tue", value: 200 }],
  W: [{ name: "W1", value: 400 }, { name: "W2", value: 650 }, { name: "W3", value: 500 }],
  M: [
    { name: "W1", value: 350 },
    { name: "W2", value: 620 },
    { name: "W3", value: 480 },
    { name: "W4", value: 750 },
  ],
  "6M": [{ name: "Jan", value: 200 }, { name: "Feb", value: 500 }],
  Y: [{ name: "2024", value: 300 }, { name: "2025", value: 900 }],
  ALL: [{ name: "2019", value: 150 }, { name: "2025", value: 1200 }],
};

export default function PaymentGoal() {
  const [range, setRange] = useState("M");

  return (
    <Card className="bg-gradient-to-br from-[#0d1114] via-[#16191f] to-[#0c0f14] rounded-2xl shadow-lg border border-[#1f2227] col-span-1">
      <CardHeader className="text-white font-semibold text-lg">
        Payment goal
      </CardHeader>

      <CardContent className="pt-2">
        <div className="text-3xl font-bold text-[#4affc3] mb-2">48%</div>

        <ResponsiveContainer width="100%" height={67}>
          <LineChart data={paymentRanges[range]}>
            <Line type="monotone" dataKey="value" stroke="#4affc3" strokeWidth={2} dot={false} />
            <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="#6f7880" />
            <YAxis hide />
            <Tooltip contentStyle={{ background: '#0f1113', color: '#fff', borderRadius: 10 }} />
          </LineChart>
        </ResponsiveContainer>

        {/* Time Range Tabs */}
        <div className="flex justify-between mt-4 text-sm">
          {["D", "W", "M", "6M", "Y", "ALL"].map((label) => (
            <button
              key={label}
              onClick={() => setRange(label)}
              className={`px-2 py-1 ${
                range === label
                  ? "text-[#4affc3] font-semibold"
                  : "text-[#6f7880]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
