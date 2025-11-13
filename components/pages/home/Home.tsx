
'use client';

// import { Card, CardHeader, CardContent } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
// import PaymentGoal from './PaymentGoal'
// const usageData = [
//   { name: "BTC", value: 52 },
//   { name: "ETH", value: 38 },
//   { name: "BNB", value: 75 }
// ];
// const paymentData = [
//   { name: "D", value: 400 },
//   { name: "W", value: 600 },
//   { name: "M", value: 900 },
//   { name: "6M", value: 1200 },
//   { name: "Y", value: 1450 }
// ];
// const balanceData = [
//   { date: "20 Feb", value: 6000 },
//   { date: "22 Feb", value: 8000 },
//   { date: "26 Feb", value: 9250 },
//   { date: "30 Feb", value: 8500 },
//   { date: "34 Feb", value: 7800 },
// ];

// export default function Home() {
//   return (
//     <div className="min-h-screen font-sans bg-black px-8 py-7 text-[#d0dee2]">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-7">
//         <h1 className="text-3xl font-bold tracking-wide text-white">Dashboard</h1>
//         <Input placeholder="Search..." className="bg-[#0b0d10] text-[#4affc3] text-lg rounded-xl w-72 border border-[#1f2227] placeholder:text-[#6f7880]" />
//         <div className="flex items-center gap-4">
//           <Avatar>
//             <AvatarImage src="https://randomuser.me/api/portraits/men/15.jpg" />
//             <AvatarFallback>HR</AvatarFallback>
//           </Avatar>
//           <div className="text-right">
//             <span className="text-[#d0dee2] font-semibold">HR Rumen</span>
//             <span className="block text-xs text-[#4affc3]">rumen.design</span>
//           </div>
//         </div>
//       </div>

//       <div className="grid grid-cols-4 gap-6">
//         {/* Usage Plan */}
//         <Card className="bg-gradient-to-br from-[#0d1114] via-[#16191f] to-[#0c0f14] rounded-2xl shadow-lg border border-[#1f2227] col-span-1">
//           <CardHeader className="text-white font-semibold text-lg">Usage plan</CardHeader>
//           <CardContent>
//             <div className="flex gap-2 items-end mb-4">
//               {usageData.map((d) => (
//                 <div
//   key={d.name}
//   className="flex flex-col items-center justify-end"
// >
//   <div className="relative w-16 h-32 bg-gradient-to-br from-[#0d1114] via-[#16191f] to-[#0c0f14] rounded-xl overflow-hidden border border-[#1f2227]">
//     {/* Filled portion */}
//     <div
//       className="absolute bottom-0 left-0 w-full bg-[#0ef2c7] transition-all duration-500"
//       style={{ height: `${d.value}%` }}
//     />
//   </div>

//   <span className="text-xs text-[#6f7880] mt-1">{d.name}</span>
// </div>

//               ))}
//             </div>
//             <div className="text-2xl font-bold text-white mb-1">78$</div>
//             <div className="text-xs text-[#6f7880]">Jun 10 - Mar 22</div>
//           </CardContent>
//         </Card>

//         {/* Payment Goal */}
//          <PaymentGoal/>
//         {/* Amount of Credit */}
//         <Card className="bg-gradient-to-br from-[#0d1114] via-[#16191f] to-[#0c0f14] rounded-2xl shadow-lg border border-[#1f2227] col-span-2">
//           <CardHeader className="flex flex-col items-start">
//             <div className="font-semibold text-[#a7b4bb] text-lg">Amount of credit</div>
//             <div className="text-4xl font-bold text-white mt-2">152.52 BTC</div>
//             <div className="text-lg text-[#a7b4bb]">$152,758.522</div>
//           </CardHeader>
//           <CardContent className="pt-3">
//             <div className="text-xs font-semibold text-[#6f7880] mb-1">Active investors • Mandatory payment</div>
//             <div className="flex gap-7">
//               <div>
//                 <div className="text-[#4affc3] font-semibold">$4,788.00</div>
//                 <div className="text-[11px] text-[#4affc3]">Total in & out +3.9%</div>
//               </div>
//               <div>
//                 <div className="text-[#FFD600] font-semibold">$2,898.00</div>
//                 <div className="text-[11px] text-[#4affc3]">In +3.9%</div>
//               </div>
//               <div>
//                 <div className="text-[#ff5ca7] font-semibold">$7,788.00</div>
//                 <div className="text-[11px] text-[#4affc3]">Out +3.9%</div>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Market & Balance */}
//       <div className="flex justify-center gap-6 mt-6">
//         {/* Market */}
//         <Card className="bg-gradient-to-br from-[#0d1114] via-[#16191f] to-[#0c0f14] rounded-2xl min-w-72 shadow-lg border border-[#1f2227] col-span-2">
//           <CardHeader className="text-white font-semibold text-lg">Market</CardHeader>
//           <CardContent>
//             {["Bitcoin", "Ethereum", "Tether", "Dice"].map((coin, i) => (
//               <div className="flex items-center justify-between my-3" key={coin}>
//                 <div className="flex items-center gap-3">
//                   <div className={`w-6 h-6 rounded-full flex items-center justify-center text-lg font-bold ${i === 0 ? "bg-[#f2a900] text-[#0d1114]" : i === 1 ? "bg-[#627eea] text-white" : "bg-[#0ef2c7] text-white"}`}>{coin[0]}</div>
//                   <div>
//                     <span className="font-bold text-white">{coin}</span>
//                     <span className="block text-xs text-[#6f7880]">{["BTC", "ETH", "USDT", "DIC"][i]}</span>
//                   </div>
//                 </div>
//                 <div className="text-right">
//                   <div className="text-white text-lg">$52,522.00</div>
//                   <div className="text-xs text-[#ff365a]">-758.6</div>
//                 </div>
//               </div>
//             ))}
//           </CardContent>
//         </Card>

//         {/* Total Balance Chart */}
//         <Card className="bg-gradient-to-br from-[#0d1114] via-[#16191f] to-[#0c0f14]  w-full rounded-2xl shadow-lg border border-[#1f2227] col-span-4">
//           <CardHeader className="flex flex-row justify-between items-center">
//             <div>
//               <div className="text-[#4affc3] font-bold text-lg mb-0">Total Balance</div>
//               <div className="text-3xl font-bold text-white mt-1">$15,500.00 <span className="text-[#4affc3] text-lg font-semibold align-super ml-1">↑ 52.8%</span></div>
//             </div>
//             <div>
//               <span className="text-[#6f7880] text-xs mr-4">D W M 6M Y ALL</span>
//             </div>
//           </CardHeader>
//           <CardContent className="pt-2 w-full">
//             <ResponsiveContainer width="100%" height={120}>
//               <LineChart data={balanceData}>
//                 <Line type="monotone" dataKey="value" stroke="#0ef2c7" strokeWidth={3} dot={false} />
//                 <XAxis dataKey="date" axisLine={false} tickLine={false} stroke="#6f7880" />
//                 <YAxis hide />
//                 <Tooltip contentStyle={{ background: '#0d1114', color: '#fff', borderRadius: 10 }} />
//               </LineChart>
//             </ResponsiveContainer>
//           </CardContent>
//         </Card>

//         {/* Top Goal */}
//         {/* <Card className="bg-[#0d1114] rounded-2xl shadow-lg border border-[#1f2227] col-span-2 flex items-center justify-center text-white text-lg font-bold">
//           Top Goal
//         </Card> */}
//       </div>

//       {/* Bottom row */}
//       <div className="grid grid-cols-3 gap-6 mt-6">
//         <Card className="bg-[#0d1114] rounded-2xl shadow-lg border border-[#1f2227] flex items-center justify-center text-white text-lg font-bold py-12">
//           Payment goal
//         </Card>
//         <Card className="bg-[#0d1114] rounded-2xl shadow-lg border border-[#1f2227] flex items-center justify-center text-white text-lg font-bold py-12">
//           Sells goal
//         </Card>
//         <Card className="bg-[#0d1114] rounded-2xl shadow-lg border border-[#1f2227] flex items-center justify-center text-white text-lg font-bold py-12">
//           Order book
//         </Card>
//       </div>
//     </div>
//   );
// }


"use client";

import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
} from "recharts";
import { Wallet } from "lucide-react";
import Overview from "./Overview";
import PortfolioPerformance from "./PortfolioPerformance";
/* ---------------------------
   Sample crypto-style data
   (replace with real API later)
   ---------------------------*/
const dominanceData = [
  { name: "BTC", value: 52 },
  { name: "ETH", value: 18 },
  { name: "BNB", value: 8 },
];
const portfolioPerformance = [
  { date: "01 Jul", value: 22000 },
  { date: "05 Jul", value: 23800 },
  { date: "09 Jul", value: 23100 },
  { date: "13 Jul", value: 24500 },
  { date: "17 Jul", value: 25400 },
  { date: "21 Jul", value: 27200 },
  { date: "25 Jul", value: 28800 },
  { date: "29 Jul", value: 31200 },
];
const marketTickers = [
  { name: "Bitcoin", symbol: "BTC", price: 52200, change: -1.45 },
  { name: "Ethereum", symbol: "ETH", price: 3180, change: +2.18 },
  { name: "Solana", symbol: "SOL", price: 110.4, change: +5.6 },
  { name: "BNB", symbol: "BNB", price: 420.1, change: -0.8 },
];
const watchlist = [
  { name: "DOGE", price: 0.084, change: +3.4 },
  { name: "LINK", price: 7.12, change: -2.2 },
  { name: "ADA", price: 0.52, change: +1.9 },
];
const gainers = [
  { name: "SOL", price: 110.4, change: +5.6 },
  { name: "AVAX", price: 26.2, change: +4.3 },
];
const losers = [
  { name: "BTC", price: 52200, change: -1.45 },
  { name: "BNB", price: 420.1, change: -0.8 },
];



/* Utility: small sparkline micro-chart data generator (for tickers) */
function microData(base = 100, variance = 30) {
  return Array.from({ length: 8 }).map((_, i) => ({
    value: Math.round(base + Math.sin(i / 2) * variance + Math.random() * 8),
  }));
}

/* ---------------------------
   Main Page Component
   ---------------------------*/
export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-black px-8 py-7 text-[#d0dee2]">
      {/* Header */}
      <div className="flex justify-between items-center mb-7">
        <h1 className="text-3xl font-bold tracking-wide text-white">Dashboard</h1>

        <Input
          placeholder="Search markets, coins..."
          className="bg-[#0b0d10] text-[#4affc3] text-lg rounded-xl w-72 border border-[#1f2227] placeholder:text-[#6f7880]"
        />

        <div className="flex items-center gap-4">
          <Avatar>
            <AvatarImage src="https://randomuser.me/api/portraits/men/15.jpg" />
            <AvatarFallback>HR</AvatarFallback>
          </Avatar>
          <div className="text-right">
            <span className="text-[#d0dee2] font-semibold">HR Rumen</span>
            <span className="block text-xs text-[#4affc3]">rumen.design</span>
          </div>
        </div>
      </div>

      {/* Top row (Dominance | PaymentGoal replaced by Portfolio Allocation | Portfolio Overview) */}
      <div className="grid grid-cols-4 gap-6">
        {/* Market Dominance */}
        <Card className="bg-gradient-to-br from-[#0d1114] via-[#16191f] to-[#0c0f14] rounded-2xl shadow-lg border border-[#1f2227] col-span-1">
          <CardHeader className="text-white font-semibold text-lg">Market Dominance</CardHeader>
          <CardContent>
            <div className="flex gap-2 items-end mb-4">
              {dominanceData.map((d) => (
                <div key={d.name} className="flex flex-col items-center justify-end">
                  <div className="relative w-16 h-32 bg-gradient-to-br from-[#0d1114] via-[#16191f] to-[#0c0f14] rounded-xl overflow-hidden border border-[#1f2227]">
                    <div
                      className="absolute bottom-0 left-0 w-full bg-[#0ef2c7] transition-all duration-500"
                      style={{ height: `${d.value}%` }}
                    />
                  </div>
                  <span className="text-xs text-[#6f7880] mt-1">{d.name}</span>
                </div>
              ))}
            </div>
            <div className="text-2xl font-bold text-white mb-1">Top 3</div>
            <div className="text-xs text-[#6f7880]">BTC / ETH / BNB</div>
          </CardContent>
        </Card>

        {/* Portfolio Allocation (kept PaymentGoal component size & spot) */}
        <Card className="bg-gradient-to-br from-[#0d1114] via-[#16191f] to-[#0c0f14] rounded-2xl shadow-lg border border-[#1f2227] col-span-1">
          <CardHeader className="text-white font-semibold text-lg">Portfolio Allocation</CardHeader>
          <CardContent className="pt-2">
            <div className="text-3xl font-bold text-[#4affc3] mb-2">$32,240</div>
            <div className="text-xs text-[#6f7880] mb-3">Total portfolio value</div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#f2a900]" />
                  <span className="text-sm">BTC</span>
                </div>
                <span className="text-sm text-[#6f7880]">52%</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#627eea]" />
                  <span className="text-sm">ETH</span>
                </div>
                <span className="text-sm text-[#6f7880]">18%</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#0ef2c7]" />
                  <span className="text-sm">BNB</span>
                </div>
                <span className="text-sm text-[#6f7880]">8%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Portfolio Overview (Amount of Credit slot) */}
       <Overview/>
      </div>

      {/* Market & Portfolio Performance row */}
      <div className="flex justify-center gap-6 mt-6">
        {/* Market (Top cryptos list with sparkline) */}
        <Card className="bg-gradient-to-br from-[#0d1114] via-[#16191f] to-[#0c0f14] rounded-2xl min-w-80 shadow-lg border border-[#1f2227] col-span-2">
          <CardHeader className="text-white font-semibold text-lg">Market</CardHeader>
          <CardContent>
            {marketTickers.map((coin) => (
              <div className="flex items-center justify-between my-3" key={coin.symbol}>
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-lg font-bold ${coin.symbol === "BTC" ? "bg-[#f2a900] text-[#0d1114]" : coin.symbol === "ETH" ? "bg-[#627eea] text-white" : "bg-[#0ef2c7] text-white"}`}>
                    {coin.symbol[0]}
                  </div>
                  <div>
                    <span className="font-bold text-white">{coin.name}</span>
                    <span className="block text-xs text-[#6f7880]">{coin.symbol}</span>
                  </div>
                </div>

                <div className="text-right flex items-center gap-6">
                  <div className="text-white text-lg">${coin.price.toLocaleString()}</div>
                  <div className={`text-xs ${coin.change >= 0 ? "text-[#6CFF8F]" : "text-[#ff6b6b]"}`}>
                    {coin.change >= 0 ? "+" : ""}
                    {coin.change}%
                  </div>

                  {/* <div className="w-16 h-6">
                    <ResponsiveContainer width="100%" height="100%" >
                      <LineChart data={microData(coin.price / (coin.symbol === "BTC" ? 500 : 10), 6)}>
                        <Line type="monotone" dataKey="value" stroke={coin.change >= 0 ? "#6CFF8F" : "#ff6b6b"} strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div> */}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Total Balance Chart */}
       <PortfolioPerformance/>
      </div>

      {/* Bottom row: Watchlist | Gainers | Losers */}
      <div className="grid grid-cols-3 gap-6 mt-6">
        {/* Watchlist */}
        <Card className="bg-[#0d1114] rounded-2xl shadow-lg border border-[#1f2227] py-4">
          <CardHeader className="text-white font-semibold text-lg">Watchlist</CardHeader>
          <CardContent>
            <div className="space-y-3">
              {watchlist.map((w) => (
                <div key={w.name} className="flex items-center justify-between p-3 rounded-xl bg-[#0f1318]/60 border border-[#1b1f29]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#627eea] flex items-center justify-center text-white font-bold">{w.name[0]}</div>
                    <div>
                      <div className="font-semibold">{w.name}</div>
                      <div className="text-xs text-[#6f7880]">{w.price}</div>
                    </div>
                  </div>
                  <div className={`text-sm ${w.change >= 0 ? "text-[#6CFF8F]" : "text-[#ff6b6b]"}`}>{w.change >= 0 ? "+" : ""}{w.change}%</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Gainers */}
        <Card className="bg-[#0d1114] rounded-2xl shadow-lg border border-[#1f2227] py-4">
          <CardHeader className="text-white font-semibold text-lg">Top Gainers</CardHeader>
          <CardContent>
            <div className="space-y-3">
              {gainers.map((g) => (
                <div key={g.name} className="flex items-center justify-between p-3 rounded-xl bg-[#0f1318]/60 border border-[#1b1f29]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#0ef2c7] flex items-center justify-center text-black font-bold">{g.name[0]}</div>
                    <div>
                      <div className="font-semibold">{g.name}</div>
                      <div className="text-xs text-[#6f7880]">${g.price}</div>
                    </div>
                  </div>
                  <div className="text-sm text-[#6CFF8F]">+{g.change}%</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Losers */}
        <Card className="bg-[#0d1114] rounded-2xl shadow-lg border border-[#1f2227] py-4">
          <CardHeader className="text-white font-semibold text-lg">Top Losers</CardHeader>
          <CardContent>
            <div className="space-y-3">
              {losers.map((l) => (
                <div key={l.name} className="flex items-center justify-between p-3 rounded-xl bg-[#0f1318]/60 border border-[#1b1f29]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#f87171] flex items-center justify-center text-white font-bold">{l.name[0]}</div>
                    <div>
                      <div className="font-semibold">{l.name}</div>
                      <div className="text-xs text-[#6f7880]">${l.price}</div>
                    </div>
                  </div>
                  <div className="text-sm text-[#ff6b6b]">{l.change}%</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
