"use client";

import React, { useEffect, useRef, useState } from "react";
import { createChart, ColorType, CandlestickData, LineData } from "lightweight-charts";
import toast, { Toaster } from "react-hot-toast";

// -------------------- Sample Candles (replace with API easily) --------------------
const candleData: CandlestickData[] = [
  { time: "2024-02-01", open: 95500, high: 96000, low: 95200, close: 95800 },
  { time: "2024-02-02", open: 95800, high: 96600, low: 95700, close: 96400 },
  { time: "2024-02-03", open: 96400, high: 97200, low: 96300, close: 97000 },
  { time: "2024-02-04", open: 97000, high: 98400, low: 96900, close: 97900 },
  { time: "2024-02-05", open: 97900, high: 99200, low: 97700, close: 98800 },
  { time: "2024-02-06", open: 98800, high: 100200, low: 98600, close: 99750 },
  { time: "2024-02-07", open: 99750, high: 100800, low: 99400, close: 100600 },
  { time: "2024-02-08", open: 100600, high: 101300, low: 100200, close: 101000 },
  { time: "2024-02-09", open: 101000, high: 102400, low: 100900, close: 102100 },
  { time: "2024-02-10", open: 102100, high: 103200, low: 101800, close: 102950 },
  { time: "2024-02-11", open: 102950, high: 104000, low: 102500, close: 103700 },
  { time: "2024-02-12", open: 103700, high: 104600, low: 103200, close: 104400 },
  { time: "2024-02-13", open: 104400, high: 105300, low: 104000, close: 105000 },
  { time: "2024-02-14", open: 105000, high: 106200, low: 104800, close: 105850 },
  { time: "2024-02-15", open: 105850, high: 107000, low: 105600, close: 106700 },
  { time: "2024-02-16", open: 106700, high: 107800, low: 106400, close: 107300 },
  { time: "2024-02-17", open: 107300, high: 108500, low: 107000, close: 108100 },
  { time: "2024-02-18", open: 108100, high: 109200, low: 107800, close: 108950 },
  { time: "2024-02-19", open: 108950, high: 110000, low: 108600, close: 109700 },
  { time: "2024-02-20", open: 109700, high: 110900, low: 109200, close: 110400 },
  { time: "2024-02-21", open: 110400, high: 111300, low: 110000, close: 110900 },
  { time: "2024-02-22", open: 110900, high: 112000, low: 110400, close: 111600 },
  { time: "2024-02-23", open: 111600, high: 112800, low: 111200, close: 112300 },
  { time: "2024-02-24", open: 112300, high: 113400, low: 112000, close: 113000 },
  { time: "2024-02-25", open: 113000, high: 114200, low: 112700, close: 113900 },
  { time: "2024-02-26", open: 113900, high: 115000, low: 113500, close: 114600 },
  { time: "2024-02-27", open: 114600, high: 115800, low: 114100, close: 115300 },
  { time: "2024-02-28", open: 115300, high: 116400, low: 115000, close: 116000 },
  { time: "2024-02-29", open: 116000, high: 117200, low: 115600, close: 116800 },
  { time: "2024-03-01", open: 116800, high: 118000, low: 116400, close: 117600 },
  { time: "2024-03-02", open: 117600, high: 118800, low: 117200, close: 118300 },
  { time: "2024-03-03", open: 118300, high: 119600, low: 118000, close: 119200 },
  { time: "2024-03-04", open: 119200, high: 120300, low: 118900, close: 120000 },
  { time: "2024-03-05", open: 120000, high: 121500, low: 119800, close: 121200 },
  { time: "2024-03-06", open: 121200, high: 122400, low: 120900, close: 121900 },
  { time: "2024-03-07", open: 121900, high: 123000, low: 121400, close: 122700 },
  { time: "2024-03-08", open: 122700, high: 123900, low: 122100, close: 123400 },
  { time: "2024-03-09", open: 123400, high: 124600, low: 123000, close: 124200 },
  { time: "2024-03-10", open: 124200, high: 125300, low: 123900, close: 124900 },
  { time: "2024-03-11", open: 124900, high: 126200, low: 124500, close: 125800 },
  { time: "2024-03-12", open: 125800, high: 126900, low: 125400, close: 126500 },
  { time: "2024-03-13", open: 126500, high: 127800, low: 126200, close: 127300 },
  { time: "2024-03-14", open: 127300, high: 128400, low: 126900, close: 128000 },
  { time: "2024-03-15", open: 128000, high: 129000, low: 127500, close: 128700 },
  { time: "2024-03-16", open: 128700, high: 130000, low: 128300, close: 129600 },
];

// -------------------- Utility: Simple MA --------------------
function simpleMA(data: CandlestickData[], period = 8): LineData[] {
  const res: LineData[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      res.push({ time: data[i].time as string, value: data[i].close as number });
      continue;
    }
    let sum = 0;
    for (let j = i - period + 1; j <= i; j++) sum += (data[j].close as number);
    res.push({ time: data[i].time as string, value: +(sum / period).toFixed(2) });
  }
  return res;
}

// -------------------- Component --------------------
export default function TradingNeon() {
  const chartRef = useRef<HTMLDivElement | null>(null);
  const [lastPrice, setLastPrice] = useState<number>(candleData[candleData.length - 1].close as number);
  const [amount, setAmount] = useState<string>("0.01");
  const [price, setPrice] = useState<string>(""); // for limit orders
  const [orderType, setOrderType] = useState<"market" | "limit">("market");
  const [side, setSide] = useState<"buy" | "sell">("buy");

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = createChart(chartRef.current, {
      layout: {
        background: { color: "rgba(7,10,18,0.9)", type: ColorType.Solid },
        textColor: "#9aa5b1",
      },
      rightPriceScale: { visible: true, borderColor: "rgba(255,255,255,0.04)" },
      timeScale: { borderColor: "rgba(255,255,255,0.04)" },
      crosshair: {
        mode: 1,
        vertLine: { color: "rgba(255,255,255,0.03)" },
        horzLine: { color: "rgba(255,255,255,0.03)" },
      },
      width: chartRef.current.clientWidth,
      height: 480,
    });

    // Candles with neon colors
    const candleSeries = chart.addSeries({
      // v4+ API: addSeries with type 'Candlestick'
      type: "Candlestick",
      upColor: "#FFD86B",
      downColor: "#FF7AB0",
      borderUpColor: "#FFD86B",
      borderDownColor: "#FF7AB0",
      wickUpColor: "#FFD86B",
      wickDownColor: "#FF7AB0",
    });

    candleSeries.setData(candleData);

    // add a simple MA line
    const maSeries = chart.addSeries({ type: "Line" });
    maSeries.applyOptions({
      color: "#9b5cff",
      lineWidth: 2,
    });
    maSeries.setData(simpleMA(candleData, 8));

    // Floating current price horizontal line
    const last = candleData[candleData.length - 1].close as number;
    setLastPrice(last);
    const priceLineId = candleSeries.createPriceLine({
      price: last,
      color: "#39f3c7",
      lineWidth: 1,
      lineStyle: 2, // dashed
      axisLabelVisible: true,
      title: `${last}`,
    });

    const resize = () => {
      chart.applyOptions({
        width: chartRef.current ? chartRef.current.clientWidth : 0,
        height: chartRef.current ? chartRef.current.clientHeight : 420,
      });
    };

    window.addEventListener("resize", resize);

    // hover crosshair event to show price/time tooltip via DOM (optional)
    const unsubscribe = chart.subscribeCrosshairMove((param) => {
      if (!param || !param.time) return;
      const point = param.point;
      const seriesPrices = param.seriesData.get(candleSeries as any);
      if (seriesPrices && seriesPrices.value) {
        setLastPrice(Math.round(seriesPrices.value as number));
      }
    });

    return () => {
      window.removeEventListener("resize", resize);
      unsubscribe();
      chart.remove();
    };
  }, []);

  // -------------------- Order Handlers --------------------
  const execOrder = () => {
    const amt = Number(amount);
    const pr = orderType === "market" ? lastPrice : Number(price || lastPrice);
    if (!amt || amt <= 0) {
      toast.error("Enter a valid amount", { style: neonToastStyle(false) });
      return;
    }
    if (orderType === "limit" && (!price || Number(price) <= 0)) {
      toast.error("Enter a valid price for limit order", { style: neonToastStyle(false) });
      return;
    }

    // fake execution response
    const text = side === "buy"
      ? `Bought ${amt} BTC @ ${pr.toLocaleString()}`
      : `Sold ${amt} BTC @ ${pr.toLocaleString()}`;

    toast((t) => (
      <div style={{ color: side === "buy" ? "#39f3c7" : "#ff7ab0" }}>
        <div style={{ fontWeight: 700 }}>{side === "buy" ? "BUY" : "SELL"}</div>
        <div style={{ fontSize: 13 }}>{text}</div>
        <div style={{ marginTop: 6 }}>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-2 py-1 rounded-md text-xs"
            style={{ background: "rgba(255,255,255,0.04)", color: "#fff" }}
          >
            Close
          </button>
        </div>
      </div>
    ), { style: neonToastStyle(side === "buy") });

    // reset limit price for demo
    setPrice("");
  };

  // style helper for toast
  function neonToastStyle(isBuy: boolean) {
    return {
      background: "#0b1114",
      border: `1px solid ${isBuy ? "#39f3c7" : "#ff7ab0"}`,
      color: isBuy ? "#39f3c7" : "#ff7ab0",
    } as React.CSSProperties;
  }

  // -------------------- UI --------------------
  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-[#070810] via-[#071026] to-[#100b1a] text-white">
      <Toaster position="top-right" />

      <div className="grid grid-cols-12 gap-6">
        {/* Left: chart */}
        <div className="col-span-8">
          {/* header */}
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#111827] flex items-center justify-center border border-[#272b36]">
                  <img src="/icons/btc.png" className="w-5" alt="btc" />
                </div>
                <div>
                  <div className="text-sm text-[#9aa5b1]">BTC / USDT</div>
                  <div className="text-3xl font-extrabold text-white">{lastPrice.toLocaleString()}</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-xs text-[#9aa5b1]">Timeframe</div>
              <div className="bg-[#0f1317] p-1 rounded-md border border-[#1f232b] text-xs">
                <button className="px-2 py-1 rounded-sm bg-[#111827]">1h</button>
                <button className="px-2 ml-1 py-1 rounded-sm">4h</button>
                <button className="px-2 ml-1 py-1 rounded-sm">1D</button>
              </div>
            </div>
          </div>

          <div
            ref={chartRef}
            className="w-full rounded-2xl overflow-hidden border border-[#161a22] shadow-2xl"
            style={{
              background:
                "linear-gradient(180deg, rgba(8,10,20,0.7) 0%, rgba(15,12,30,0.65) 100%)",
            }}
          />

          {/* bottom tabs (coin quick list) */}
          <div className="mt-4 flex gap-3 overflow-auto">
            {[
              { name: "ETH/USDT", color: "#9b5cff" },
              { name: "SOL/USDT", color: "#ffd86b" },
              { name: "MATIC/USDT", color: "#39f3c7" },
              { name: "TUSD/USDT", color: "#ff7ab0" },
            ].map((t) => (
              <div key={t.name} className="px-4 py-2 rounded-2xl bg-[#0f1317] border border-[#1b1f26] flex items-center gap-3 min-w-[140px]">
                <div className="text-sm">{t.name}</div>
                <div style={{ color: t.color }} className="text-sm font-semibold">+1.2%</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Trade Panel */}
        <aside className="col-span-4">
          <div className="bg-[#0d1115]/60 backdrop-blur-md p-5 rounded-2xl border border-[#20232a] shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm text-[#9aa5b1]">Trade</div>
              <div className="text-xs text-[#6f7880]">Balance: 0.234 BTC</div>
            </div>

            {/* side toggle */}
            <div className="flex gap-2 mb-3">
              <button
                onClick={() => setSide("buy")}
                className={`flex-1 px-3 py-2 rounded-lg font-semibold ${side === "buy" ? "bg-[#002925] text-[#39f3c7] border border-[#39f3c7]" : "bg-[#0f1317] text-[#9aa5b1] border border-[#1f2227]"}`}
              >
                Buy
              </button>
              <button
                onClick={() => setSide("sell")}
                className={`flex-1 px-3 py-2 rounded-lg font-semibold ${side === "sell" ? "bg-[#2b0016] text-[#ff7ab0] border border-[#ff7ab0]" : "bg-[#0f1317] text-[#9aa5b1] border border-[#1f2227]"}`}
              >
                Sell
              </button>
            </div>

            {/* order type */}
            <div className="flex gap-2 mb-3">
              <button
                onClick={() => setOrderType("market")}
                className={`flex-1 px-3 py-2 rounded-lg ${orderType === "market" ? "bg-[#131a1b] text-[#fff]" : "bg-[#0f1317] text-[#9aa5b1]"}`}
              >
                Market
              </button>
              <button
                onClick={() => setOrderType("limit")}
                className={`flex-1 px-3 py-2 rounded-lg ${orderType === "limit" ? "bg-[#131a1b] text-[#fff]" : "bg-[#0f1317] text-[#9aa5b1]"}`}
              > 
                Limit
              </button>
            </div>

            {/* amount */}
            <label className="text-xs  text-[#9aa5b1]">Amount</label>
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-transparent border border-[#1f2227] rounded-md px-3 py-2 mb-3 text-white"
              placeholder="0.01"
            />

            {/* price (only for limit) */}
            <label className="text-xs text-[#9aa5b1]">Price (USD)</label>
            <input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              disabled={orderType === "market"}
              className={`w-full bg-transparent border border-[#1f2227] rounded-md px-3 py-2 mb-3 text-white ${orderType === "market" ? "opacity-50" : ""}`}
              placeholder={lastPrice.toString()}
            />

            {/* quick % buttons */}
            <div className="flex gap-2 mb-4">
              {[25, 50, 75, 100].map((p) => (
                <button key={p} className="flex-1 px-2 py-1 rounded-lg bg-[#111827] text-xs">{p}%</button>
              ))}
            </div>

            {/* action buttons */}
            <div className="flex gap-3">
              <button
                onClick={execOrder}
                className="flex-1 px-4 py-3 rounded-lg font-bold text-black"
                style={{ background: side === "buy" ? "#39f3c7" : "#111827" }}
              >
                {side === "buy" ? "Buy BTC" : "Sell BTC"}
              </button>

              <button
                onClick={() => toast("Order preview opened", { style: neonToastStyle(true) })}
                className="px-3 py-3 rounded-lg border border-[#1f2227] bg-transparent"
              >
                Preview
              </button>
            </div>
          </div>

          {/* small ledger / orders panel */}
          <div className="mt-4 bg-[#0f1317] p-4 rounded-2xl border border-[#20242f]">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm text-[#9aa5b1]">Open Orders</div>
              <div className="text-xs text-[#6f7880]">History</div>
            </div>

            <div className="text-xs text-[#9aa5b1]">
              No open orders for demo
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
