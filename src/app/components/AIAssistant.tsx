import { useState } from "react";
import { Bot, X, Send } from "lucide-react";
import { GlassCard } from "./GlassCard";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "สวัสดีค่ะ! ฉันคือ TaxMate AI ผู้ช่วยวางแผนภาษีของคุณ มีอะไรให้ช่วยไหมคะ?",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const quickQuestions = [
    "ลดภาษียังไงดี",
    "ควรซื้อ SSF เท่าไหร่",
    "ปีนี้ภาษีฉันประมาณเท่าไหร่",
  ];

  const aiResponses: { [key: string]: string } = {
    "ลดภาษียังไงดี":
      "จากข้อมูลรายได้ของคุณ ผมแนะนำให้ลงทุน SSF 60,000 บาท และ RMF 40,000 บาท จะช่วยลดภาษีได้ประมาณ 29,000 บาท หรือคิดเป็น 60% ของภาษีทั้งหมดค่ะ",
    "ควรซื้อ SSF เท่าไหร่":
      "สำหรับรายได้ของคุณที่ 720,000 บาทต่อปี แนะนำให้ลงทุน SSF ประมาณ 60,000-80,000 บาท ซึ่งจะช่วยลดภาษีได้ดีและยังไม่กระทบสภาพคล่องมากเกินไปค่ะ",
    "ปีนี้ภาษีฉันประมาณเท่าไหร่":
      "จากรายได้ปัจจุบันของคุณ ภาษีปีนี้จะประมาณ 48,000 บาท แต่ถ้าใช้กลยุทธ์ที่ AI แนะนำ จะสามารถลดลงเหลือเพียง 27,000 บาท ประหยัดได้ 21,000 บาทเลยค่ะ",
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: text,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const response =
        aiResponses[text] ||
        "ขอโทษค่ะ ฉันยังไม่เข้าใจคำถามนี้ ลองถามคำถามอื่นได้นะคะ หรือเลือกจากคำถามที่แนะนำด้านล่างค่ะ";

      const aiMessage: Message = {
        id: messages.length + 2,
        text: response,
        sender: "ai",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    }, 1000);

    setInputValue("");
  };

  return (
    <>
      {/* Floating Button - Mobile Optimized */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-20 right-4 w-14 h-14 rounded-full bg-gradient-to-r from-[#FF2E88] to-[#FF7FBF] flex items-center justify-center shadow-lg z-50"
        style={{ boxShadow: "0 0 30px rgba(255, 46, 136, 0.6)" }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? (
          <X className="w-7 h-7 text-white" />
        ) : (
          <Bot className="w-7 h-7 text-white" />
        )}
      </motion.button>

      {/* Chat Window - Full Screen on Mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#0A0A0A]"
          >
            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="bg-[#121212]/95 backdrop-blur-xl border-b border-[#FF2E88]/20 px-4 py-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#FF2E88] to-[#FF7FBF] flex items-center justify-center">
                      <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">TaxMate AI</h3>
                      <p className="text-xs text-[#B8B8B8]">ผู้ช่วยส่วนตัว</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-10 h-10 rounded-xl bg-[#1a1a1a] flex items-center justify-center border border-[#FF2E88]/20"
                  >
                    <X className="w-5 h-5 text-[#FF2E88]" />
                  </button>
                </div>
              </div>

              {/* Messages - Scrollable */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                        message.sender === "user"
                          ? "bg-gradient-to-r from-[#FF2E88] to-[#FF7FBF] text-white"
                          : "bg-[#1a1a1a] text-white border border-[#FF2E88]/20"
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Questions - Horizontal Scroll */}
              <div className="px-4 py-3 border-t border-[#FF2E88]/20 bg-[#121212]/60">
                <p className="text-xs text-[#B8B8B8] mb-2">คำถามที่ถามบ่อย:</p>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {quickQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => handleSendMessage(question)}
                      className="text-xs px-4 py-2 rounded-full bg-[#1a1a1a] text-[#FF7FBF] border border-[#FF2E88]/20 hover:border-[#FF2E88]/50 transition-all whitespace-nowrap flex-shrink-0"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input - Fixed Bottom */}
              <div className="px-4 py-3 border-t border-[#FF2E88]/20 bg-[#121212]/95 backdrop-blur-xl">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        handleSendMessage(inputValue);
                      }
                    }}
                    placeholder="พิมพ์คำถาม..."
                    className="flex-1 bg-[#1a1a1a] border border-[#FF2E88]/20 rounded-xl px-4 py-3 text-white placeholder-[#B8B8B8] focus:outline-none focus:border-[#FF2E88]/50"
                  />
                  <button
                    onClick={() => handleSendMessage(inputValue)}
                    className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#FF2E88] to-[#FF7FBF] flex items-center justify-center shadow-lg shadow-[#FF2E88]/30 active:scale-95 transition-transform"
                  >
                    <Send className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}