import { GlassCard } from "./GlassCard";
import { Check, TrendingDown, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface Strategy {
  id: number;
  name: string;
  details: string[];
  taxAmount: number;
  savings: number;
  recommended: boolean;
}

export function Strategies() {
  const [selectedStrategy, setSelectedStrategy] = useState(2);

  const strategies: Strategy[] = [
    {
      id: 1,
      name: "ทางเลือก 1",
      details: ["SSF 100,000 บาท"],
      taxAmount: 28000,
      savings: 20000,
      recommended: false,
    },
    {
      id: 2,
      name: "ทางเลือก 2 (แนะนำ)",
      details: ["SSF 60,000 บาท", "RMF 40,000 บาท"],
      taxAmount: 19000,
      savings: 29000,
      recommended: true,
    },
    {
      id: 3,
      name: "ทางเลือก 3",
      details: ["ประกันชีวิต 80,000 บาท"],
      taxAmount: 34000,
      savings: 14000,
      recommended: false,
    },
    {
      id: 4,
      name: "ทางเลือก 4",
      details: ["SSF 50,000 บาท", "ประกันชีวิต 50,000 บาท", "บริจาค 20,000 บาท"],
      taxAmount: 22000,
      savings: 26000,
      recommended: false,
    },
  ];

  return (
    <div className="space-y-4 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-white mb-1">แผนภาษี</h2>
        <p className="text-sm text-[#B8B8B8] mb-4">AI แนะนำทางเลือกที่ดีที่สุด</p>
        
        <GlassCard>
          <div className="flex items-center justify-between">
            <div className="text-sm text-[#B8B8B8]">ภาษีปัจจุบัน</div>
            <div className="text-2xl font-bold text-white">48,000 ฿</div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Strategies - Vertical Stack for Mobile */}
      <div className="space-y-4">
        {strategies.map((strategy, index) => (
          <motion.div
            key={strategy.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <button
              onClick={() => setSelectedStrategy(strategy.id)}
              className="w-full text-left active:scale-95 transition-transform"
            >
              <GlassCard
                glow={strategy.recommended}
                className={`relative transition-all ${
                  selectedStrategy === strategy.id
                    ? "border-[#FF2E88] ring-2 ring-[#FF2E88]/30"
                    : ""
                }`}
              >
                {strategy.recommended && (
                  <div className="absolute -top-2 -right-2 bg-gradient-to-r from-[#FF2E88] to-[#FF7FBF] text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg shadow-[#FF2E88]/50 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>AI แนะนำ</span>
                  </div>
                )}

                <div className="mb-4">
                  <h3 className="font-bold text-white mb-3">{strategy.name}</h3>
                  <div className="space-y-2">
                    {strategy.details.map((detail, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-[#FF2E88]/20 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-[#FF7FBF]" />
                        </div>
                        <span className="text-sm text-white">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#FF2E88]/20 pt-4 space-y-3">
                  {/* Tax Amount - Large Display */}
                  <div className="bg-gradient-to-br from-[#FF2E88]/10 to-[#FF7FBF]/10 rounded-xl p-4 text-center">
                    <div className="text-xs text-[#B8B8B8] mb-1">ภาษีที่ต้องจ่าย</div>
                    <div className="text-3xl font-bold text-white">
                      {strategy.taxAmount.toLocaleString()} ฿
                    </div>
                  </div>

                  {/* Savings */}
                  <div className="flex items-center justify-between p-3 bg-[#FF2E88]/10 rounded-xl border border-[#FF2E88]/30">
                    <div className="flex items-center gap-2">
                      <TrendingDown className="w-5 h-5 text-[#FF2E88]" />
                      <span className="text-sm text-white">ประหยัดได้</span>
                    </div>
                    <span className="text-xl font-bold text-[#FF2E88]">
                      {strategy.savings.toLocaleString()} ฿
                    </span>
                  </div>

                  {/* Savings Percentage */}
                  <div className="bg-[#1a1a1a] rounded-xl p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-[#B8B8B8]">อัตราประหยัด</span>
                      <span className="text-sm font-bold text-[#FF7FBF]">
                        {((strategy.savings / 48000) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-3 bg-[#FF2E88]/20 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#FF2E88] to-[#FF7FBF] rounded-full transition-all duration-500"
                        style={{ width: `${(strategy.savings / 48000) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                {selectedStrategy === strategy.id && (
                  <div className="mt-4">
                    <button className="w-full bg-gradient-to-r from-[#FF2E88] to-[#FF7FBF] text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-[#FF2E88]/30">
                      เลือกแผนนี้
                    </button>
                  </div>
                )}
              </GlassCard>
            </button>
          </motion.div>
        ))}
      </div>

      {/* Quick Comparison - Simplified for Mobile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <GlassCard>
          <h3 className="font-bold text-white mb-4">เปรียบเทียบแผน</h3>
          <div className="space-y-2">
            {strategies.map((strategy) => (
              <div
                key={strategy.id}
                className={`p-3 rounded-xl ${
                  strategy.recommended
                    ? "bg-[#FF2E88]/10 border border-[#FF2E88]/30"
                    : "bg-[#1a1a1a]"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-white">{strategy.name}</span>
                  {strategy.recommended && (
                    <span className="text-xs text-[#FF7FBF]">แนะนำ</span>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <div className="text-[#B8B8B8] mb-1">ภาษี</div>
                    <div className="text-white font-bold">{strategy.taxAmount.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-[#B8B8B8] mb-1">ประหยัด</div>
                    <div className="text-[#FF2E88] font-bold">{strategy.savings.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-[#B8B8B8] mb-1">อัตรา</div>
                    <div className="text-[#FF7FBF] font-bold">
                      {((strategy.savings / 48000) * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}