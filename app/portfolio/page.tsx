"use client";

import {
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  Bitcoin,
  TrendingUp,
} from "lucide-react";

const balanceGraph = [
  { name: "Jan", value: 2000 },
  { name: "Feb", value: 24800 },
  { name: "Mar", value: 900 },
  { name: "Apr", value: 26300 },
  { name: "May", value: 28700 },
  { name: "Jun", value: 32240 },
]; 
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import React from "react";
import RecentActivity from '@/components/pages/portfolio/RecentActivity'
import BalanceChart from '@/components/pages/portfolio/BalanceChart'
// ========================
// 🔵 Type Definitions
// ========================
interface GraphPoint {
  value: number;
  name?: string;
}

interface Holding {
  name: string;
  symbol: string;
  reward: number;
  change: number;
  profit: string;
  icon: React.ReactNode;
  data: GraphPoint[];
}

interface HoldingCardProps extends Holding {}

// ========================
// 🔥 Premium Holding Card (TSX)
// ========================
const HoldingCard: React.FC<HoldingCardProps> = ({
  name,
  symbol,
  icon,
  reward,
  change,
  profit,
  data,
}) => {
  return (
    <div
      className="
      bg-[#0e1116]/70 backdrop-blur-2xl
      border border-[#232532]
      rounded-3xl p-6 shadow-[0_0_25px_rgba(120,90,255,0.15)]
      relative overflow-hidden hover:scale-[1.02] transition
    "
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#1b1e27] flex items-center justify-center">
            {icon}
          </div>
          <div>
            <p className="text-gray-400 text-sm">Proof of Stake</p>
            <h3 className="text-white font-semibold text-lg">
              {name} ({symbol})
            </h3>
          </div>
        </div>

        <button
          className="
          w-9 h-9 rounded-xl bg-[#1b1e27] 
          border border-[#2d3143] flex items-center justify-center
          hover:bg-[#272b39]
        "
        >
          <ArrowUpRight className="text-white opacity-70" size={20} />
        </button>
      </div>

      {/* Reward Rate */}
      <p className="text-gray-400 text-sm mb-1">Reward Rate</p>
      <h2 className="text-3xl font-bold text-white mb-1 drop-shadow">
        {reward}%
      </h2>

      <p className="text-[#6CFF8F] font-semibold text-sm flex items-center gap-1 mb-4">
        <span className="w-2 h-2 bg-[#6CFF8F] rounded-full"></span>
        {change > 0 ? "+" : ""}
        {change}%
      </p>

      {/* Profit Badge */}
      <div className="absolute right-6 bottom-24 bg-[#ffffff15] text-white px-3 py-1 rounded-xl border border-[#ffffff20] text-sm backdrop-blur-xl">
        +${profit}
      </div>

      {/* Chart */}
      <div className="h-24 mt-3 -mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="purpleGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="15%" stopColor="#9b5cff" stopOpacity={0.6} />
                <stop offset="100%" stopColor="#9b5cff" stopOpacity={0} />
              </linearGradient>
            </defs>

            <Area
              type="monotone"
              dataKey="value"
              stroke="#b58aff"
              strokeWidth={3}
              fill="url(#purpleGlow)"
            />

            {data.map((d, i) => (
              <circle
                key={i}
                cx={(i / (data.length - 1)) * 100 + "%"}
                cy={100 - (d.value / 3000) * 100 + "%"}
                r="4"
                fill="#d7b3ff"
                stroke="#ffffff50"
                strokeWidth="2"
              />
            ))}

            <Tooltip cursor={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// ========================
// 🔥 Main Wallet Page (TSX)
// ========================
const WalletPage: React.FC = () => {
  const balanceGraph: GraphPoint[] = [
    { name: "Jan", value: 22000 },
    { name: "Feb", value: 24800 },
    { name: "Mar", value: 25900 },
    { name: "Apr", value: 26300 },
    { name: "May", value: 28700 },
    { name: "Jun", value: 32240 },
  ];

  const microGraph: GraphPoint[] = [
    { value: 1200 },
    { value: 1600 },
    { value: 1400 },
    { value: 2100 },
    { value: 2600 },
    { value: 2956 },
  ];

  const holdings: Holding[] = [
    {
      name: "Ethereum",
      symbol: "ETH",
      reward: 13.62,
      change: 6.25,
      profit: "2,956",
      icon: <img src="/icons/eth.png" className="w-6" />,
      data: microGraph,
    },
    {
      name: "Bitcoin",
      symbol: "BTC",
      reward: 4.82,
      change: 2.15,
      profit: "1,240",
      icon: <Bitcoin className="text-yellow-400" size={30} />,
      data: microGraph,
    },
    {
      name: "Solana",
      symbol: "SOL",
      reward: 9.32,
      change: -1.4,
      profit: "684",
      icon: <TrendingUp className="text-cyan-400" size={30} />,
      data: microGraph,
    },
  ];

  return (
    <div className="min-h-screen w-full p-8 bg-gradient-to-b from-[#0b0e13] via-[#10141b] to-[#080a0e] text-white">
      <h1 className="text-4xl font-extrabold tracking-wide mb-8 drop-shadow">
        My Portfolio
      </h1>

      {/* Holdings Section */}
      <h2 className="text-2xl font-bold mb-4 tracking-wide drop-shadow">
        Your Holdings
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
        {holdings.map((c, i) => (
          <HoldingCard key={i} {...c} />
        ))}
      </div>

      {/* Balance Chart */}
      {/* <div className="bg-[#0f1317]/60 backdrop-blur-xl p-8 rounded-3xl border border-[#20242f] shadow-xl mb-12">
        <div className="flex justify-between mb-5">
          <div>
            <p className="text-gray-400">Total Balance</p>
            <h2 className="text-4xl font-extrabold text-[#39f3c7] drop-shadow">
              $32,240.50
            </h2>
          </div>
          <Wallet size={42} className="text-[#39f3c7]" />
        </div>

        <div className="h-56 w-full mt-4">
          <ResponsiveContainer>
            <AreaChart data={balanceGraph}>
              <defs>
                <linearGradient id="balanceGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="10%" stopColor="#39f3c7" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="#39f3c7" stopOpacity={0} />
                </linearGradient>
              </defs>

              <XAxis dataKey="name" stroke="#6f7880" />
              <YAxis hide />

              <Area
                type="monotone"
                dataKey="value"
                stroke="#39f3c7"
                strokeWidth={3}
                fill="url(#balanceGlow)"
              />

              <Tooltip
                contentStyle={{
                  background: "#0f1113",
                  borderRadius: "10px",
                  border: "1px solid #1f2227",
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div> */}
      <BalanceChart />;

      {/* Activity */}
      {/* <div className="bg-[#0f1317]/60 backdrop-blur-xl border border-[#1b1f29] p-7 rounded-3xl shadow-xl">
        <h2 className="text-2xl font-semibold mb-6 tracking-wide">
          Recent Activity
        </h2>

        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex items-center justify-between p-5 mb-4 rounded-2xl bg-[#13171f]/50 border border-[#1c202a] hover:bg-[#1a1f24]/60 transition"
          >
            <div>
              <p className="font-semibold">Crypto Purchase</p>
              <p className="text-gray-400 text-sm">Via Wallet Connect</p>
            </div>
            <span className="text-green-400 font-bold flex items-center gap-1">
              <ArrowUpRight size={20} /> +$420
            </span>
          </div>
        ))}
      </div> */}
      <RecentActivity/>
    </div>
  );
};

export default WalletPage;
