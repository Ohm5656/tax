import { GlassCard } from "./GlassCard";
import { TrendingUp, TrendingDown, Lightbulb, AlertCircle, User, Mail, Phone, Settings } from "lucide-react";
import { motion } from "motion/react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function Insights() {
  const projectionData = [
    { year: "2024", tax: 48000, optimized: 27000 },
    { year: "2025", tax: 52000, optimized: 29000 },
    { year: "2026", tax: 56000, optimized: 31000 },
    { year: "2027", tax: 60000, optimized: 33000 },
  ];

  const insights = [
    {
      type: "positive",
      icon: TrendingDown,
      title: "ประหยัดภาษีได้ดี",
      description: "ลงทุน SSF เพิ่มอีก 20,000 บาท ภาษีจะลดอีก 4,000 บาท",
      color: "#FF2E88",
    },
    {
      type: "warning",
      icon: AlertCircle,
      title: "โอกาสที่พลาด",
      description: "มีวงเงิน RMF เหลืออีก 60,000 บาท ที่ยังไม่ได้ใช้",
      color: "#FF7FBF",
    },
    {
      type: "tip",
      icon: Lightbulb,
      title: "คำแนะนำ",
      description: "ซื้อประกันสุขภาพเพิ่มเติม ลดหย่อนได้ถึง 25,000 บาท",
      color: "#FF4DA6",
    },
    {
      type: "trend",
      icon: TrendingUp,
      title: "แนวโน้มรายได้",
      description: "รายได้เติบโต 8.2% ต่อปี ควรปรับแผนภาษี",
      color: "#B8B8B8",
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
        <h2 className="text-2xl font-bold text-white mb-1">โปรไฟล์</h2>
        <p className="text-sm text-[#B8B8B8] mb-4">ข้อมูลและข้อมูลเชิงลึกของคุณ</p>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <GlassCard glow>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FF2E88] to-[#FF7FBF] flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-white mb-1">คุณสมชาย</h3>
              <p className="text-sm text-[#B8B8B8]">ผู้ใช้งานตั้งแต่ ม.ค. 2024</p>
            </div>
            <button className="w-10 h-10 rounded-xl bg-[#1a1a1a] flex items-center justify-center border border-[#FF2E88]/20">
              <Settings className="w-5 h-5 text-[#FF2E88]" />
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-[#1a1a1a] rounded-xl">
              <Mail className="w-5 h-5 text-[#FF7FBF]" />
              <span className="text-sm text-white">somchai@email.com</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-[#1a1a1a] rounded-xl">
              <Phone className="w-5 h-5 text-[#FF7FBF]" />
              <span className="text-sm text-white">081-234-5678</span>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Current Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <GlassCard>
          <h3 className="font-bold text-white mb-4">สถานะปัจจุบัน</h3>
          <div className="space-y-3">
            <div className="bg-[#1a1a1a] rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#B8B8B8]">รายได้ต่อปี</span>
                <div className="flex items-center gap-1 text-[#FF7FBF]">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-xs">+8.2%</span>
                </div>
              </div>
              <div className="text-3xl font-bold text-white">720,000 ฿</div>
            </div>

            <div className="bg-[#1a1a1a] rounded-xl p-4">
              <div className="text-sm text-[#B8B8B8] mb-2">ภาษีปีนี้</div>
              <div className="text-3xl font-bold text-white mb-1">48,000 ฿</div>
              <div className="text-xs text-[#B8B8B8]">อัตราภาษี 15%</div>
            </div>

            <div className="bg-[#FF2E88]/10 border border-[#FF2E88]/30 rounded-xl p-4">
              <div className="text-sm text-[#B8B8B8] mb-2">ลดภาษีได้</div>
              <div className="text-3xl font-bold text-[#FF2E88] mb-1">21,000 ฿</div>
              <div className="text-xs text-[#FF7FBF]">43.75% ของภาษี</div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Projection Chart - Simplified for Mobile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <GlassCard>
          <h3 className="font-bold text-white mb-4">คาดการณ์ 4 ปีข้างหน้า</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={projectionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#FF2E88" opacity={0.1} />
              <XAxis 
                dataKey="year" 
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
              <Line
                type="monotone"
                dataKey="tax"
                stroke="#B8B8B8"
                strokeWidth={2}
                name="ภาษีปกติ"
                dot={{ fill: "#B8B8B8", r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="optimized"
                stroke="#FF2E88"
                strokeWidth={2}
                name="ภาษีหลังลดหย่อน"
                dot={{ fill: "#FF2E88", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 p-3 bg-[#1a1a1a] rounded-xl">
            <p className="text-xs text-[#B8B8B8]">
              ภาษีปีหน้าคาดว่า <span className="text-white font-bold">52,000 บาท</span>{" "}
              แต่ถ้าใช้แผนที่ AI แนะนำ จะจ่ายเพียง{" "}
              <span className="text-[#FF2E88] font-bold">29,000 บาท</span>
            </p>
          </div>
        </GlassCard>
      </motion.div>

      {/* AI Insights - Vertical Stack */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="space-y-3"
      >
        <h3 className="font-bold text-white">AI วิเคราะห์ให้คุณ</h3>
        {insights.map((insight, index) => (
          <GlassCard key={index}>
            <div className="flex items-start gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  backgroundColor: `${insight.color}20`,
                  border: `1px solid ${insight.color}40`,
                }}
              >
                <insight.icon className="w-5 h-5" style={{ color: insight.color }} />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-white mb-1">{insight.title}</h4>
                <p className="text-xs text-[#B8B8B8]">{insight.description}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </motion.div>

      {/* Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <GlassCard>
          <h3 className="font-bold text-white mb-4">AI แนะนำให้ทำต่อไป</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-[#1a1a1a] rounded-xl">
              <div className="w-7 h-7 rounded-full bg-[#FF2E88]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#FF2E88] font-bold text-sm">1</span>
              </div>
              <div className="flex-1">
                <h4 className="text-sm text-white font-bold mb-1">เพิ่ม SSF อีก 20,000 บาท</h4>
                <p className="text-xs text-[#B8B8B8]">
                  ลดภาษีได้อีก 4,000 บาท และได้ผลตอบแทนจากการลงทุน
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-[#1a1a1a] rounded-xl">
              <div className="w-7 h-7 rounded-full bg-[#FF7FBF]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#FF7FBF] font-bold text-sm">2</span>
              </div>
              <div className="flex-1">
                <h4 className="text-sm text-white font-bold mb-1">พิจารณาซื้อประกันสุขภาพ</h4>
                <p className="text-xs text-[#B8B8B8]">
                  รับสิทธิลดหย่อนได้ถึง 25,000 บาท พร้อมความคุ้มครอง
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-[#1a1a1a] rounded-xl">
              <div className="w-7 h-7 rounded-full bg-[#FF4DA6]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#FF4DA6] font-bold text-sm">3</span>
              </div>
              <div className="flex-1">
                <h4 className="text-sm text-white font-bold mb-1">ทบทวนแผนภาษีทุก 6 เดือน</h4>
                <p className="text-xs text-[#B8B8B8]">
                  ปรับกลยุทธ์ให้เหมาะสมกับรายได้ที่เปลี่ยนแปลง
                </p>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}