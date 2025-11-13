  import React from 'react'
  import { Card,CardContent,CardHeader } from '@/components/ui/card'
  const Overview = () => {
    return (
     
  <Card className="bg-linear-to-br from-[#0d1114] via-[#16191f] to-[#0c0f14] rounded-2xl shadow-lg border border-[#1f2227] col-span-2">
          <CardHeader className="flex flex-col items-start">
            <div className="font-semibold text-[#a7b4bb] text-lg">Portfolio Overview</div>
            <div className="text-4xl font-bold text-white mt-2">$32,240.50</div>
            <div className="text-lg text-[#a7b4bb]">+ $4,320 (24h)</div>
          </CardHeader>
          <CardContent className="pt-3 ">
            <div className="text-xs font-semibold text-[#6f7880] ">Holdings • Allocation</div>

            <div className="grid grid-cols-3 gap-6 mt-4  bg-[rgba(255,255,255,0.05)] p-5 w-full">
              <div>
                <div className="text-[#4affc3] font-semibold">$16,750</div>
                <div className="text-[11px] text-[#6f7880]">BTC • 52%</div>
              </div>
              <div>
                <div className="text-[#FFD600] font-semibold">$5,803</div>
                <div className="text-[11px] text-[#6f7880]">ETH • 18%</div>
              </div>
              <div>
                <div className="text-[#ff5ca7] font-semibold">$2,579</div>
                <div className="text-[11px] text-[#6f7880]">BNB • 8%</div>
              </div>
            </div>
          </CardContent>
        </Card>
    )
  }
  
  export default Overview
  
  