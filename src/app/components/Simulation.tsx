import { GlassCard } from "./GlassCard";
import { useState } from "react";
import { motion } from "motion/react";
import { TrendingDown, PiggyBank } from "lucide-react";
import * as Slider from "@radix-ui/react-slider";

export function Simulation() {
  const [ssf, setSSF] = useState(60000);
  const [rmf, setRMF] = useState(40000);
  const [insurance, setInsurance] = useState(30000);
  const [donation, setDonation] = useState(10000);

  const baseIncome = 720000;
  const baseTax = 48000;

  // Calculate tax reduction (simplified)
  const totalDeduction = ssf + rmf + insurance + donation;
  const taxReduction = Math.min(totalDeduction * 0.15, baseTax * 0.7);
  const finalTax = baseTax - taxReduction;
  const savings = taxReduction;

  return (
    <div className="space-y-4 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-white mb-1">ลองปรับแผน</h2>
        <p className="text-sm text-[#B8B8B8] mb-4">ดูผลแบบเรียลไทม์</p>
      </motion.div>

      {/* Results Card - Show First on Mobile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <GlassCard glow>
          <h3 className="font-bold text-white mb-4">ผลลัพธ์</h3>
          
          {/* Large Result Display */}
          <div className="text-center bg-gradient-to-br from-[#FF2E88]/20 to-[#FF7FBF]/20 rounded-2xl p-6 border border-[#FF2E88]/30 mb-4">
            <div className="text-sm text-[#B8B8B8] mb-2">ภาษีที่ต้องจ่าย</div>
            <div className="text-5xl font-bold text-white mb-1">
              {Math.round(finalTax).toLocaleString()} ฿
            </div>
            <div className="text-xs text-[#FF7FBF]">
              ประหยัด {((savings / baseTax) * 100).toFixed(1)}%
            </div>
          </div>

          <div className="space-y-3">
            {/* Original Tax */}
            <div className="flex items-center justify-between p-4 bg-[#1a1a1a] rounded-xl">
              <span className="text-sm text-[#B8B8B8]">ภาษีเดิม</span>
              <span className="font-bold text-white">
                {baseTax.toLocaleString()} ฿
              </span>
            </div>
            
            {/* Savings */}
            <div className="flex items-center justify-between p-4 bg-[#FF2E88]/10 rounded-xl border border-[#FF2E88]/30">
              <div className="flex items-center gap-2">
                <TrendingDown className="w-5 h-5 text-[#FF2E88]" />
                <span className="text-sm text-white">ประหยัดได้</span>
              </div>
              <span className="font-bold text-[#FF2E88]">
                -{savings.toLocaleString()} ฿
              </span>
            </div>

            {/* Total Deduction */}
            <div className="flex items-center justify-between p-4 bg-[#FF7FBF]/10 rounded-xl border border-[#FF7FBF]/30">
              <div className="flex items-center gap-2">
                <PiggyBank className="w-5 h-5 text-[#FF7FBF]" />
                <span className="text-sm text-white">ยอดลดหย่อนรวม</span>
              </div>
              <span className="font-bold text-white">
                {totalDeduction.toLocaleString()} ฿
              </span>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Sliders - Large and Touch Friendly */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-4"
      >
        <h3 className="font-bold text-white">ปรับแต่งแผนของคุณ</h3>

        {/* SSF Slider */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <label className="text-white font-bold">SSF</label>
            <span className="text-xl text-[#FF2E88] font-bold">
              {ssf.toLocaleString()} ฿
            </span>
          </div>
          <Slider.Root
            className="relative flex items-center select-none touch-none w-full h-12"
            value={[ssf]}
            onValueChange={(value) => setSSF(value[0])}
            max={200000}
            step={5000}
          >
            <Slider.Track className="bg-[#1a1a1a] relative grow rounded-full h-3">
              <Slider.Range className="absolute bg-gradient-to-r from-[#FF2E88] to-[#FF7FBF] rounded-full h-full" />
            </Slider.Track>
            <Slider.Thumb
              className="block w-8 h-8 bg-white shadow-lg shadow-[#FF2E88]/50 rounded-full hover:bg-[#FF7FBF] focus:outline-none focus:ring-4 focus:ring-[#FF2E88]/30"
              aria-label="SSF"
            />
          </Slider.Root>
          <div className="flex justify-between text-xs text-[#B8B8B8] mt-2">
            <span>0</span>
            <span>200,000</span>
          </div>
        </GlassCard>

        {/* RMF Slider */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <label className="text-white font-bold">RMF</label>
            <span className="text-xl text-[#FF7FBF] font-bold">
              {rmf.toLocaleString()} ฿
            </span>
          </div>
          <Slider.Root
            className="relative flex items-center select-none touch-none w-full h-12"
            value={[rmf]}
            onValueChange={(value) => setRMF(value[0])}
            max={200000}
            step={5000}
          >
            <Slider.Track className="bg-[#1a1a1a] relative grow rounded-full h-3">
              <Slider.Range className="absolute bg-gradient-to-r from-[#FF7FBF] to-[#FF4DA6] rounded-full h-full" />
            </Slider.Track>
            <Slider.Thumb
              className="block w-8 h-8 bg-white shadow-lg shadow-[#FF7FBF]/50 rounded-full hover:bg-[#FF7FBF] focus:outline-none focus:ring-4 focus:ring-[#FF7FBF]/30"
              aria-label="RMF"
            />
          </Slider.Root>
          <div className="flex justify-between text-xs text-[#B8B8B8] mt-2">
            <span>0</span>
            <span>200,000</span>
          </div>
        </GlassCard>

        {/* Insurance Slider */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <label className="text-white font-bold">ประกันชีวิต</label>
            <span className="text-xl text-[#FF4DA6] font-bold">
              {insurance.toLocaleString()} ฿
            </span>
          </div>
          <Slider.Root
            className="relative flex items-center select-none touch-none w-full h-12"
            value={[insurance]}
            onValueChange={(value) => setInsurance(value[0])}
            max={100000}
            step={5000}
          >
            <Slider.Track className="bg-[#1a1a1a] relative grow rounded-full h-3">
              <Slider.Range className="absolute bg-[#FF4DA6] rounded-full h-full" />
            </Slider.Track>
            <Slider.Thumb
              className="block w-8 h-8 bg-white shadow-lg shadow-[#FF4DA6]/50 rounded-full hover:bg-[#FF4DA6] focus:outline-none focus:ring-4 focus:ring-[#FF4DA6]/30"
              aria-label="Insurance"
            />
          </Slider.Root>
          <div className="flex justify-between text-xs text-[#B8B8B8] mt-2">
            <span>0</span>
            <span>100,000</span>
          </div>
        </GlassCard>

        {/* Donation Slider */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <label className="text-white font-bold">บริจาค</label>
            <span className="text-xl text-[#B8B8B8] font-bold">
              {donation.toLocaleString()} ฿
            </span>
          </div>
          <Slider.Root
            className="relative flex items-center select-none touch-none w-full h-12"
            value={[donation]}
            onValueChange={(value) => setDonation(value[0])}
            max={50000}
            step={5000}
          >
            <Slider.Track className="bg-[#1a1a1a] relative grow rounded-full h-3">
              <Slider.Range className="absolute bg-[#B8B8B8] rounded-full h-full" />
            </Slider.Track>
            <Slider.Thumb
              className="block w-8 h-8 bg-white shadow-lg rounded-full hover:bg-[#B8B8B8] focus:outline-none focus:ring-4 focus:ring-[#B8B8B8]/30"
              aria-label="Donation"
            />
          </Slider.Root>
          <div className="flex justify-between text-xs text-[#B8B8B8] mt-2">
            <span>0</span>
            <span>50,000</span>
          </div>
        </GlassCard>
      </motion.div>

      {/* Investment Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <GlassCard>
          <h3 className="font-bold text-white mb-4">รายละเอียด</h3>
          <div className="space-y-3">
            {ssf > 0 && (
              <div className="flex items-center justify-between p-3 bg-[#FF2E88]/10 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#FF2E88]"></div>
                  <span className="text-sm text-white">SSF</span>
                </div>
                <span className="text-sm font-bold text-[#FF2E88]">
                  {((ssf / totalDeduction) * 100).toFixed(0)}%
                </span>
              </div>
            )}
            {rmf > 0 && (
              <div className="flex items-center justify-between p-3 bg-[#FF7FBF]/10 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#FF7FBF]"></div>
                  <span className="text-sm text-white">RMF</span>
                </div>
                <span className="text-sm font-bold text-[#FF7FBF]">
                  {((rmf / totalDeduction) * 100).toFixed(0)}%
                </span>
              </div>
            )}
            {insurance > 0 && (
              <div className="flex items-center justify-between p-3 bg-[#FF4DA6]/10 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#FF4DA6]"></div>
                  <span className="text-sm text-white">ประกันชีวิต</span>
                </div>
                <span className="text-sm font-bold text-[#FF4DA6]">
                  {((insurance / totalDeduction) * 100).toFixed(0)}%
                </span>
              </div>
            )}
            {donation > 0 && (
              <div className="flex items-center justify-between p-3 bg-[#B8B8B8]/10 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#B8B8B8]"></div>
                  <span className="text-sm text-white">บริจาค</span>
                </div>
                <span className="text-sm font-bold text-[#B8B8B8]">
                  {((donation / totalDeduction) * 100).toFixed(0)}%
                </span>
              </div>
            )}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}