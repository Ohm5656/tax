import { Outlet, Link, useLocation } from "react-router";
import { LayoutDashboard, Target, SlidersHorizontal, Bot, User } from "lucide-react";
import { AIAssistant } from "./AIAssistant";
import { motion } from "motion/react";

export function Root() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "หน้าหลัก", icon: LayoutDashboard },
    { path: "/strategies", label: "แผนภาษี", icon: Target },
    { path: "/simulation", label: "จำลอง", icon: SlidersHorizontal },
    { path: "/insights", label: "โปรไฟล์", icon: User },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-20">
      {/* Compact Header - Mobile First */}
      <header className="border-b border-[#FF2E88]/20 bg-[#121212]/95 backdrop-blur-xl sticky top-0 z-40">
        <div className="px-4 py-3 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF2E88] to-[#FF7FBF] flex items-center justify-center shadow-lg shadow-[#FF2E88]/50">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-white">TaxMate AI</h1>
            <p className="text-xs text-[#B8B8B8]">ผู้ช่วยวางแผนภาษี</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-6">
        <Outlet />
      </main>

      {/* Bottom Navigation Bar - Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#121212]/95 backdrop-blur-xl border-t border-[#FF2E88]/20 z-40">
        <div className="grid grid-cols-4 h-16">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className="relative flex flex-col items-center justify-center gap-1"
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#FF2E88]' : 'text-[#B8B8B8]'}`} />
                <span className={`text-xs ${isActive ? 'text-[#FF2E88]' : 'text-[#B8B8B8]'}`}>
                  {item.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FF2E88] to-[#FF7FBF]"
                    style={{ boxShadow: '0 0 10px #FF2E88' }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* AI Assistant Floating Button */}
      <AIAssistant />
    </div>
  );
}