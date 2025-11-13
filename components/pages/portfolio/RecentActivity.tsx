"use client";

import { Card } from "@/components/ui/card";
import Image from "next/image";

// ------------------------
// 🔵 Type Definitions
// ------------------------
export interface ActivityItem {
  name: string;
  date: string;
  icon: string;
  price: number;
  change: number;
  balance: number;
  subBalance: number;
  proportion: number;
}

interface RecentActivityProps {
  data?: ActivityItem[];
}

// ------------------------
// 🔵 Component
// ------------------------
export default function RecentActivity({ data }: RecentActivityProps) {
  
  // Public crypto icon CDN
  const iconBase =
    "bnv.png";

  // Default sample data (used only if no props are passed)
  const sampleData: ActivityItem[] =
    data || [
      {
        name: "Bitcoin",
        date: "15 Feb, 2024",
        icon: 'bnb.webp',
        price: 180.99,
        change: 2.7,
        balance: 475.22,
        subBalance: 127.99,
        proportion: 65,
      },
      {
        name: "Ethereum",
        date: "15 Feb, 2024",
         icon: 'bnb.webp',
        price: 237.49,
        change: -1.71,
        balance: 105.55,
        subBalance: 127.99,
        proportion: 32,
      },
      {
        name: "Tether",
        date: "15 Feb, 2024",
      icon: 'bnb.webp',
        price: 188.0,
        change: 1.05,
        balance: 854.08,
        subBalance: 127.99,
        proportion: 70,
      },
      {
        name: "Solana",
        date: "15 Feb, 2024",
          icon: 'bnb.webp',
        price: 312.0,
        change: -0.19,
        balance: 767.5,
        subBalance: 127.99,
        proportion: 55,
      },
      {
        name: "BNB",
        date: "15 Feb, 2024",
        icon: 'bnb.webp',
        price: 310.5,
        change: 5.05,
        balance: 589.99,
        subBalance: 127.99,
        proportion: 45,
      },
    ];

  return (
    <Card className="bg-[#0d1114] rounded-2xl shadow-lg border border-[#1f2227] w-full p-4">

      {/* Header */}
      <div className="flex justify-between items-center mb-4 px-2">
        <h2 className="text-white font-semibold text-lg">Recent Activity</h2>

        <div className="flex gap-8 text-xs text-[#6f7880]">
          <span>Assets</span>
          <span>Price</span>
          <span>Balance</span>
          <span>Assets Proportion</span>
        </div>
      </div>

      {/* Activity Rows */}
      <div className="space-y-3">
        {sampleData.map((item, index) => (
          <div
            key={index}
            className="
              flex items-center justify-between 
              bg-[#13171d] border border-[#1f2227] 
              px-4 py-3 rounded-xl
            "
          >
            {/* Left Section */}
            <div className="flex items-center gap-3 w-1/4">
              <div className="w-7 h-7 rounded-full overflow-hidden bg-black">
                <Image
                  src='/portfolio/bnb.webp'
                  alt={item.name}
                  width={30}
                  height={30}
                />
              </div>

              <div>
                <div className="text-white font-semibold">{item.name}</div>
                <div className="text-[#6f7880] text-xs">{item.date}</div>
              </div>
            </div>

            {/* Price */}
            <div className="w-1/5">
              <div className="text-white">${item.price}</div>
              <div
                className={`text-xs ${
                  item.change >= 0 ? "text-[#6CFF8F]" : "text-[#ff5a5a]"
                }`}
              >
                {item.change >= 0 ? "+" : ""}
                {item.change}
              </div>
            </div>

            {/* Balance */}
            <div className="w-1/5">
              <div className="text-white">${item.balance}</div>
              <div className="text-[#6f7880] text-xs">${item.subBalance}</div>
            </div>

            {/* Progress Bar */}
            <div className="w-1/5 flex items-center">
              <div className="w-full bg-[#0b0d10] h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#2fea5b]"
                  style={{ width: `${item.proportion}%` }}
                />
              </div>
            </div>

            {/* Menu */}
            <div className="text-[#6f7880] cursor-pointer">⋮</div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center text-[#6f7880] text-sm mt-4 px-2">
        <div>Page 1 of 10</div>

        <div className="flex gap-4">
          <button className="px-3 py-1 rounded-lg bg-[#13171d] border border-[#1f2227]">
            Previous
          </button>
          <button className="px-3 py-1 rounded-lg bg-[#13171d] border border-[#1f2227]">
            Next
          </button>
        </div>
      </div>

    </Card>
  );
}
