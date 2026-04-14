import { useState } from "react";

const tabs = [
  { id: "home",     icon: "⌂",  label: "Home" },
  { id: "clients",  icon: "👥", label: "Clients" },
  { id: "invoice",  icon: "🧾", label: "",      center: true },
  { id: "products", icon: "📦", label: "Products" },
  { id: "settings", icon: "⚙",  label: "Settings" },
];

export function DarkNeon() {
  const [active, setActive] = useState("home");

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden" style={{ background: "linear-gradient(160deg, #0a0c18 0%, #0d0f1e 60%, #10122a 100%)", minHeight: "260px" }}>
      {/* Ambient glows in background */}
      <div style={{ position: "absolute", width: 200, height: 200, borderRadius: "50%", background: "rgba(124,111,247,0.15)", top: -60, right: -40, filter: "blur(40px)" }} />
      <div style={{ position: "absolute", width: 150, height: 150, borderRadius: "50%", background: "rgba(52,211,153,0.08)", bottom: 80, left: -30, filter: "blur(30px)" }} />

      {/* Mock background content */}
      <div className="flex-1 p-5 pb-0 relative">
        <div className="rounded-2xl mb-3 h-20" style={{ background: "linear-gradient(135deg, rgba(109,40,217,0.8) 0%, rgba(76,29,149,0.8) 100%)", border: "1px solid rgba(124,111,247,0.25)" }} />
        <div className="grid grid-cols-3 gap-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="rounded-xl h-12" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }} />
          ))}
        </div>
      </div>

      {/* Tab bar */}
      <div className="px-4 pb-4 pt-2">
        <div
          className="relative flex items-center justify-around rounded-[28px] px-2"
          style={{
            height: 68,
            background: "rgba(10,12,24,0.85)",
            backdropFilter: "blur(32px)",
            WebkitBackdropFilter: "blur(32px)",
            border: "1px solid rgba(124,111,247,0.4)",
            boxShadow: "0 0 0 1px rgba(124,111,247,0.1), 0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05), 0 0 40px rgba(124,111,247,0.08)",
          }}
        >
          {/* Neon top edge line */}
          <div style={{
            position: "absolute", top: 0, left: "15%", right: "15%", height: 1,
            background: "linear-gradient(90deg, transparent, rgba(124,111,247,0.8), rgba(167,139,250,0.9), rgba(124,111,247,0.8), transparent)",
            borderRadius: 1,
          }} />

          {tabs.map((tab) => {
            const isActive = active === tab.id;
            if (tab.center) {
              return (
                <button
                  key={tab.id}
                  onClick={() => setActive(tab.id)}
                  className="flex items-center justify-center relative"
                  style={{
                    width: 54, height: 54,
                    borderRadius: 18,
                    background: isActive ? "linear-gradient(135deg, #7c6ff7, #5b3fd4)" : "rgba(124,111,247,0.15)",
                    border: "1.5px solid rgba(124,111,247,0.6)",
                    boxShadow: isActive
                      ? "0 0 20px rgba(124,111,247,0.7), 0 6px 20px rgba(124,111,247,0.4), inset 0 1px 0 rgba(255,255,255,0.2)"
                      : "0 0 10px rgba(124,111,247,0.2)",
                    transition: "all 0.25s cubic-bezier(0.34,1.56,0.64,1)",
                    marginBottom: 24,
                    flexShrink: 0,
                    fontSize: 22,
                    color: "#fff",
                  }}
                >
                  {tab.icon}
                </button>
              );
            }
            return (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className="flex flex-col items-center justify-center gap-1 flex-1"
                style={{ transition: "all 0.18s cubic-bezier(0.34,1.56,0.64,1)", transform: isActive ? "scale(1.06)" : "scale(1)" }}
              >
                <div style={{
                  width: 44, height: 32, borderRadius: 10,
                  background: isActive ? "rgba(124,111,247,0.2)" : "transparent",
                  boxShadow: isActive ? "0 0 12px rgba(124,111,247,0.4)" : "none",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.2s ease",
                  fontSize: 18,
                  color: isActive ? "#a78bfa" : "rgba(255,255,255,0.3)",
                }}>
                  {tab.icon}
                </div>
                <span style={{ fontSize: 9, fontWeight: 600, color: isActive ? "#a78bfa" : "rgba(255,255,255,0.3)", fontFamily: "system-ui", letterSpacing: 0.3 }}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <style>{`button { cursor: pointer; background: none; border: none; padding: 0; } button:active { transform: scale(0.88) !important; }`}</style>
    </div>
  );
}
