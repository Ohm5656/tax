import { GlassCard } from "./GlassCard";
import { ArrowRight, TrendingDown, Sparkles, PiggyBank, TrendingUp } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function Dashboard() {
  const taxData = [
    { month: "ม.ค.", tax: 4200 },
    { month: "ก.พ.", tax: 4500 },
    { month: "มี.ค.", tax: 4100 },
    { month: "เม.ย.", tax: 4800 },
    { month: "พ.ค.", tax: 4300 },
    { month: "มิ.ย.", tax: 4600 },
  ];

  return (
    <div className="space-y-4 max-w-md mx-auto">
      {/* Main Tax Card - Large and Easy to Read */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <GlassCard glow className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#FF2E88]/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-[#FF7FBF]" />
              <span className="text-sm text-[#FF7FBF]">AI แนะนำ</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-1">ภาษีปีนี้ของคุณ</h2>
            <p className="text-sm text-[#B8B8B8] mb-6">คาดการณ์จากรายได้ปัจจุบัน</p>
            
            <div className="text-center bg-gradient-to-br from-[#FF2E88]/20 to-[#FF7FBF]/20 rounded-2xl p-6 border border-[#FF2E88]/30 mb-6">
              <div className="text-sm text-[#B8B8B8] mb-2">ภาษีคาดการณ์</div>
              <div className="text-5xl font-bold text-white mb-1">48,000 ฿</div>
              <div className="text-xs text-[#FF7FBF]">จากรายได้ 720,000 บาท</div>
            </div>

            {/* Savings Highlight */}
            <div className="bg-[#FF2E88]/10 rounded-2xl p-5 border border-[#FF2E88]/30 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#FF2E88]/20 flex items-center justify-center flex-shrink-0">
                  <TrendingDown className="w-6 h-6 text-[#FF2E88]" />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-[#B8B8B8] mb-1">ประหยัดภาษีได้</div>
                  <div className="text-3xl font-bold text-[#FF2E88]">21,000 ฿</div>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-[#FF2E88]/20">
                <p className="text-sm text-white">
                  SSF 60,000 บาท + RMF 40,000 บาท
                </p>
              </div>
            </div>

            {/* Final Tax */}
            <div className="bg-[#FF7FBF]/10 rounded-2xl p-5 border border-[#FF7FBF]/30">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#FF7FBF]/20 flex items-center justify-center flex-shrink-0">
                  <PiggyBank className="w-6 h-6 text-[#FF7FBF]" />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-[#B8B8B8] mb-1">ภาษีที่เหลือ</div>
                  <div className="text-3xl font-bold text-white">27,000 ฿</div>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-[#FF7FBF]/20">
                <p className="text-sm text-white">
                  ประหยัดได้ 43.75%
                </p>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* CTA Button - Large and Thumb Friendly */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Link to="/strategies">
          <button className="w-full bg-gradient-to-r from-[#FF2E88] to-[#FF7FBF] text-white px-6 py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-[#FF2E88]/30 active:scale-95 transition-transform">
            <span className="font-bold">ดูแผนอื่น</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </Link>
      </motion.div>

      {/* Stats Cards - Stacked Vertically */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-3"
      >
        <GlassCard>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-[#B8B8B8] mb-1">รายได้ต่อปี</div>
              <div className="text-3xl font-bold text-white">720,000 ฿</div>
            </div>
            <div className="flex items-center gap-1 text-[#FF7FBF]">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm">+8.2%</span>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-[#B8B8B8] mb-1">ลดหย่อนปัจจุบัน</div>
              <div className="text-3xl font-bold text-white">120,000 ฿</div>
            </div>
            <div className="text-xs text-[#B8B8B8] text-right">
              SSF + RMF<br/>+ ประกัน
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-[#B8B8B8] mb-1">อัตราภาษี</div>
              <div className="text-3xl font-bold text-white">15%</div>
            </div>
            <div className="text-xs text-[#B8B8B8] text-right">
              ช่วงรายได้<br/>ของคุณ
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Simplified Chart - Mobile Optimized */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <GlassCard>
          <h3 className="font-bold text-white mb-4">แนวโน้มภาษี 6 เดือน</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={taxData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#FF2E88" opacity={0.1} />
              <XAxis 
                dataKey="month" 
                stroke="#B8B8B8" 
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#B8B8B8" 
                style={{ fontSize: '12px' }}
                width={40}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#121212",
                  border: "1px solid #FF2E88",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
                labelStyle={{ color: "#FFFFFF" }}
              />
              <Bar dataKey="tax" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF2E88" />
                  <stop offset="100%" stopColor="#FF7FBF" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </motion.div>

      {/* Quick Actions - Large Touch Targets */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="space-y-3"
      >
        <h3 className="font-bold text-white">ทำต่อไป</h3>
        
        <Link to="/simulation">
          <GlassCard className="active:scale-95 transition-transform">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold text-white mb-1">ลองปรับแผน</div>
                <div className="text-sm text-[#B8B8B8]">ทดลองจำลองภาษี</div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#FF2E88]" />
            </div>
          </GlassCard>
        </Link>

        <Link to="/insights">
          <GlassCard className="active:scale-95 transition-transform">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold text-white mb-1">ดูข้อมูลเชิงลึก</div>
                <div className="text-sm text-[#B8B8B8]">AI วิเคราะห์ให้คุณ</div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#FF2E88]" />
            </div>
          </GlassCard>
        </Link>
      </motion.div>
    </div>
  );
}