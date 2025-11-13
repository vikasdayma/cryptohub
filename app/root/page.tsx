"use client";

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  BarChart2,
  CreditCard,
} from "lucide-react";

export default function Dashboard() {
  const stats = [
    {
      title: "Total Balance",
      value: "$12,580",
      change: "+2.5%",
      icon: <Wallet className="text-primary" size={24} />,
    },
    {
      title: "Income",
      value: "$4,210",
      change: "+5.1%",
      icon: <TrendingUp className="text-accent" size={24} />,
    },
    {
      title: "Expenses",
      value: "$2,980",
      change: "-1.3%",
      icon: <TrendingDown className="text-red-500" size={24} />,
    },
    {
      title: "Investments",
      value: "$6,430",
      change: "+3.8%",
      icon: <BarChart2 className="text-primary" size={24} />,
    },
  ];

  const transactions = [
    {
      id: 1,
      name: "Credit Card Bill",
      amount: "-$180",
      date: "Nov 12, 2025",
      type: "Expense",
    },
    {
      id: 2,
      name: "Freelance Income",
      amount: "+$450",
      date: "Nov 11, 2025",
      type: "Income",
    },
    {
      id: 3,
      name: "Stock Purchase",
      amount: "-$220",
      date: "Nov 10, 2025",
      type: "Investment",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground">
          Welcome Back 👋
        </h1>
        <p className="text-secondary mt-1">
          Here’s an overview of your financial activities
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="p-6 bg-card rounded-2xl shadow-lg border border-muted flex flex-col gap-3 hover:shadow-xl transition-all"
          >
            <div className="flex items-center justify-between">
              {stat.icon}
              <span
                className={`text-sm ${
                  stat.change.startsWith("+")
                    ? "text-accent"
                    : "text-red-500"
                }`}
              >
                {stat.change}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">
              {stat.value}
            </h3>
            <p className="text-sm text-secondary">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Chart Placeholder */}
      <div className="p-6 bg-card rounded-2xl shadow-lg border border-muted h-72 flex flex-col justify-center items-center text-secondary">
        <BarChart2 className="w-10 h-10 mb-3 text-primary" />
        <p>📊 Chart Area (We’ll integrate Recharts or Chart.js later)</p>
      </div>

      {/* Recent Transactions */}
      <div className="bg-card p-6 rounded-2xl shadow-lg border border-muted">
        <h2 className="text-xl font-semibold text-foreground mb-4">
          Recent Transactions
        </h2>
        <div className="space-y-3">
          {transactions.map((t) => (
            <div
              key={t.id}
              className="flex justify-between items-center p-3 rounded-xl hover:bg-muted transition"
            >
              <div>
                <p className="font-medium text-foreground">{t.name}</p>
                <p className="text-xs text-secondary">{t.date}</p>
              </div>
              <p
                className={`font-semibold ${
                  t.amount.startsWith("+")
                    ? "text-accent"
                    : "text-red-500"
                }`}
              >
                {t.amount}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
