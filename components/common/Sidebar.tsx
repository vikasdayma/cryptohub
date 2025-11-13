"use client";
import Image from "next/image";
import { useTheme } from "@/themeprovider/ThemeProvider";
import {
  LayoutDashboard,
  Wallet,
  CreditCard,
  BarChart2,
  ArrowLeftRight,
  Settings,
  Moon,
  Sun,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function Sidebar() {
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  const menuItems = [
    { label: "Dashboard", icon: <LayoutDashboard size={28} strokeWidth={1.5} />, path: "/" },
    { label: "Portfolio", icon: <Wallet size={28} strokeWidth={1.5} />, path: "/portfolio" },
    { label: "Transaction", icon: <CreditCard size={28} strokeWidth={1.5} />, path: "/transaction" },
    { label: "Crypto", icon: <BarChart2 size={28} strokeWidth={1.5} />, path: "/crypto" },
    { label: "Exchange", icon: <ArrowLeftRight size={28} strokeWidth={1.5} />, path: "/exchange" },
    { label: "Setting", icon: <Settings size={28} strokeWidth={1.5} />, path: "/settings" },
  ];

  return (
    <aside
      className="
      flex flex-col justify-between h-screen
      bg-gradient-to-br from-[#0b0e13] via-[#10141b] to-[#07090d]
      shadow-2xl border-r border-[#1b1f2a]
      w-20 2xl:w-72
      transition-all duration-300 select-none 
      sticky top-0
    "
    >
      {/* Top Section (Hidden below 2xl) */}
      <div className="hidden 2xl:flex flex-col">
        <div className="flex items-center gap-4 mb-12 mt-8 px-3">
          <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-4 border-[#39f3c7] shadow-xl bg-[#0b0e13]">
            <Image src="/home/Profile.png" alt="User" fill className="object-cover" />
          </div>
          <div>
            <h3 className="font-extrabold text-2xl text-white drop-shadow mb-1">Ghulam</h3>
            <p className="text-md text-gray-400">Product Designer</p>
          </div>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex flex-col items-center 2xl:items-start space-y-3 mt-6">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={() => router.push(item.path)}
            className="
              group flex items-center
              2xl:gap-4 gap-0
              w-14 2xl:w-[85%]
              p-3 2xl:px-6 2xl:py-4
              rounded-2xl
              bg-[#0f1217]/40 hover:bg-[#1a1f28]/70
              transition-all shadow-lg hover:shadow-cyan-500/20
              text-gray-300 hover:text-[#39f3c7]
              justify-center 2xl:justify-start
              backdrop-blur-xl
              border border-transparent hover:border-[#39f3c7]/40
            "
          >
            <span className="group-hover:scale-110 transition-transform">
              {item.icon}
            </span>
            <span className="hidden 2xl:inline ml-4 text-lg font-semibold tracking-wide drop-shadow">
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      {/* Bottom Section (Hidden below 2xl) */}
      <div className="hidden 2xl:block mb-10 px-3">
        <div className="bg-gradient-to-br from-[#1b2330]/40 to-[#0f141b]/40 p-5 rounded-2xl mb-6 text-base text-white shadow-lg border border-[#23293a]">
          <p className="font-bold mb-1 tracking-wide drop-shadow">History available</p>
          <p className="text-gray-300 text-xs">Check your weekly transaction reports</p>
        </div>
        <button
          onClick={toggleTheme}
          className="flex items-center justify-center gap-3 w-full p-3 rounded-xl bg-[#11151c] hover:bg-[#182028] hover:text-white transition-all text-gray-300 font-bold border border-[#222832] hover:border-[#39f3c7] drop-shadow"
        >
          {theme === "dark" ? <Sun size={26} /> : <Moon size={26} />}
          <span className="capitalize text-lg">{theme === "dark" ? "Light" : "Dark"} Mode</span>
        </button>
      </div>
    </aside>
  );
}
