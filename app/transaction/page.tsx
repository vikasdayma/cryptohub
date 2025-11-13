"use client";

import React from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  Clock,
  Calendar,
} from "lucide-react";

const transactions = [
  {
    date: "Dec 6, 2024, 9:16 AM",
    coin: "USDT",
    amount: "0.0094",
    type: "Send",
    status: "Completed",
    address: "1Cs4wu...uzb9gt",
  },
  {
    date: "Dec 2, 2024, 9:04 AM",
    coin: "BTC",
    amount: "0.4509",
    type: "Send",
    status: "Completed",
    address: "1PRj85...1vyrQB",
  },
  {
    date: "Nov 5, 2024, 3:16 PM",
    coin: "DASH",
    amount: "5.456",
    type: "Receive",
    status: "Pending",
    address: "194bf1...jxwCXW",
  },
  {
    date: "Oct 12, 2024, 9:04 PM",
    coin: "ETH",
    amount: "6.774",
    type: "Receive",
    status: "Completed",
    address: "135073...JHU8qx",
  },
  {
    date: "Oct 6, 2024, 5:32 PM",
    coin: "MATIC",
    amount: "43.33",
    type: "Send",
    status: "Completed",
    address: "0x145d...r224sl",
  },
  {
    date: "Oct 3, 2024, 6:16 PM",
    coin: "BTC",
    amount: "0.00797",
    type: "Send",
    status: "Completed",
    address: "19emjx...ret45",
  },
];

const TransactionsPage: React.FC = () => {
  return (
    <div className="min-h-screen w-full p-8 bg-gradient-to-b from-[#0b0e13] via-[#10141b] to-[#080a0e] text-white">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-wide drop-shadow">
          Transactions
        </h1>

        <button className="flex items-center gap-2 bg-[#1a1f29] px-4 py-2 rounded-2xl border border-[#242834] hover:bg-[#1f2531] transition">
          <Calendar size={18} className="text-gray-400" />
          <span className="text-sm text-gray-300">Filter by Date</span>
        </button>
      </div>

      {/* Overview */}
      <div className="flex flex-col md:flex-row gap-6 mb-10">
        <div className="flex-1 bg-[#0f1317]/70 border border-[#20242f] rounded-3xl p-6 shadow-[0_0_30px_rgba(120,255,120,0.1)] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#39ff83]/20 to-[#aaffc3]/10 rounded-3xl blur-2xl"></div>
          <div className="relative z-10">
            <p className="text-gray-400 text-sm mb-2">Overview</p>
            <h2 className="text-5xl font-extrabold">150</h2>
            <p className="text-gray-400 text-sm mt-2">
              From <span className="text-white">Oct 1, 2024</span> to{" "}
              <span className="text-white">Dec 12, 2024</span>
            </p>
          </div>
        </div>

        <div className="flex-1 bg-[#0f1317]/70 border border-[#20242f] rounded-3xl p-6 shadow-[0_0_30px_rgba(100,200,255,0.1)] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#00c3ff]/20 to-[#0066ff]/10 rounded-3xl blur-2xl"></div>
          <div className="relative z-10">
            <p className="text-gray-400 text-sm mb-2">Average Transaction Time</p>
            <h2 className="text-5xl font-extrabold">41s</h2>
            <p className="text-gray-400 text-sm mt-2">
              Last transaction on <span className="text-white">Dec 6, 2024</span>
            </p>
          </div>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-3 mb-6">
        {["All transactions", "Send", "Receive"].map((btn, i) => (
          <button
            key={i}
            className={`px-5 py-2 rounded-2xl border text-sm transition ${
              i === 0
                ? "bg-[#1a1f29] border-[#2a2e3b] text-white"
                : "border-[#2a2e3b] text-gray-400 hover:text-white hover:bg-[#1a1f29]"
            }`}
          >
            {btn}
          </button>
        ))}
      </div>

      {/* Transactions List */}
      <div className="space-y-3">
        {transactions.map((tx, i) => (
          <div
            key={i}
            className="flex justify-between items-center bg-[#0f1317]/60 border border-[#1d202a] p-5 rounded-2xl hover:bg-[#1a1f24]/60 transition"
          >
            {/* Left Info */}
            <div>
              <p className="text-gray-400 text-sm">{tx.date}</p>
              <div className="flex items-center gap-2 mt-1">
                {tx.type === "Send" ? (
                  <ArrowUpRight className="text-red-400" size={18} />
                ) : (
                  <ArrowDownRight className="text-green-400" size={18} />
                )}
                <p className="font-semibold text-white">
                  {tx.amount} {tx.coin}
                </p>
              </div>
            </div>

            {/* Middle Info */}
            <p className="text-gray-400 text-sm">
              {tx.type === "Send" ? "Sent to" : "Received from"}{" "}
              <span className="text-white">{tx.address}</span>
            </p>

            {/* Right Info */}
            <div className="flex items-center gap-2">
              {tx.status === "Completed" ? (
                <CheckCircle className="text-green-400" size={20} />
              ) : (
                <Clock className="text-yellow-400" size={20} />
              )}
              <span
                className={`font-semibold ${
                  tx.status === "Completed"
                    ? "text-green-400"
                    : "text-yellow-400"
                }`}
              >
                {tx.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionsPage;
