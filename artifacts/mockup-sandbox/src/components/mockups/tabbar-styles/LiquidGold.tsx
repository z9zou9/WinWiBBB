import { useState } from "react";

const tabs = [
  { id: "home",     icon: "⌂",  label: "Home" },
  { id: "clients",  icon: "👥", label: "Clients" },
  { id: "invoice",  icon: "🧾", label: "",      center: true },
  { id: "products", icon: "📦", label: "Products" },
  { id: "settings", icon: "⚙",  label: "Settings" },
];

export function LiquidGold() {
  const [active, setActive] = useState("home");
  const [ripple, setRipple] = useState<{ id: string; x: number; y: number } | null>(null);

  const handleClick = (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({ id, x: e.clientX - rect.left, y: e.clientY - rect.top });
    setTimeout(() => setRipple(null), 500);
    setActive(id);
  };

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden" style={{ background: "linear-gradient(160deg, #0a0804 0%, #12100a 50%, #1a1508 100%)", minHeight: "260px" }}>
      {/* Gold ambient glow */}
      <div style={{ position: "absolute", width: 240, height: 120, borderRadius: "50%", background: "rgba(251,191,36,0.06)", top: -20, left: "50%", transform: "translateX(-50%)", filter: "blur(40px)" }} />

      {/* Content */}
      <div className="flex-1 p-5 pb-0 relative">
        <div className="rounded-2xl mb-3 h-20" style={{
          background: "linear-gradient(135deg, rgba(251,191,36,0.2) 0%, rgba(180,130,20,0.15) 100%)",
          border: "1px solid rgba(251,191,36,0.2)",
        }} />
        <div className="grid grid-cols-3 gap-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="rounded-xl h-12" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(251,191,36,0.08)" }} />
          ))}
        </div>
      </div>

      {/* Tab bar */}
      <div className="px-4 pb-4 pt-2">
        <div style={{
          borderRadius: 30,
          padding: 1,
          background: "linear-gradient(135deg, rgba(251,191,36,0.6) 0%, rgba(180,130,20,0.4) 40%, rgba(251,191,36,0.2) 60%, rgba(245,158,11,0.5) 100%)",
          boxShadow: active === "invoice"
            ? "0 0 30px rgba(251,191,36,0.3), 0 8px 32px rgba(0,0,0,0.5)"
            : "0 8px 32px rgba(0,0,0,0.5), 0 0 20px rgba(251,191,36,0.1)",
        }}>
          <div
            className="flex items-center justify-around rounded-[28px] px-2 relative overflow-hidden"
            style={{
              height: 66,
              background: "linear-gradient(160deg, rgba(26,21,8,0.95) 0%, rgba(18,14,6,0.98) 100%)",
              backdropFilter: "blur(28px)",
              WebkitBackdropFilter: "blur(28px)",
              borderRadius: 28,
            }}
          >
            {/* Shimmer line */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 1,
              background: "linear-gradient(90deg, transparent, rgba(251,191,36,0.6), rgba(255,255,255,0.4), rgba(251,191,36,0.6), transparent)",
            }} />

            {tabs.map((tab) => {
              const isActive = active === tab.id;
              if (tab.center) {
                return (
                  <button key={tab.id} onClick={(e) => handleClick(tab.id, e)}
                    className="flex items-center justify-center relative overflow-hidden"
                    style={{
                      width: 54, height: 54, borderRadius: 18,
                      background: isActive
                        ? "linear-gradient(135deg, #fbbf24, #d97706)"
                        : "rgba(251,191,36,0.08)",
                      border: `1.5px solid rgba(251,191,36,${isActive ? "0.8" : "0.3"})`,
                      boxShadow: isActive
                        ? "0 0 24px rgba(251,191,36,0.6), 0 6px 18px rgba(251,191,36,0.3), inset 0 1px 0 rgba(255,255,255,0.3)"
                        : "0 0 10px rgba(251,191,36,0.1)",
                      transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)",
                      marginBottom: 24, flexShrink: 0, fontSize: 20,
                      color: isActive ? "#1a1508" : "rgba(251,191,36,0.7)",
                    }}
                  >
                    {tab.icon}
                    {ripple?.id === tab.id && (
                      <span style={{
                        position: "absolute",
                        left: ripple.x - 30, top: ripple.y - 30,
                        width: 60, height: 60, borderRadius: "50%",
                        background: "rgba(255,255,255,0.3)",
                        animation: "ripple 0.5s ease-out forwards",
                        pointerEvents: "none",
                      }} />
                    )}
                  </button>
                );
              }
              return (
                <button key={tab.id} onClick={(e) => handleClick(tab.id, e)}
                  className="flex flex-col items-center justify-center gap-1 flex-1 relative overflow-hidden"
                  style={{ transition: "transform 0.2s cubic-bezier(0.34,1.56,0.64,1)", transform: isActive ? "scale(1.06)" : "scale(1)" }}
                >
                  <div style={{
                    width: 44, height: 32, borderRadius: 10,
                    background: isActive ? "rgba(251,191,36,0.15)" : "transparent",
                    boxShadow: isActive ? "0 0 12px rgba(251,191,36,0.3)" : "none",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.2s ease", fontSize: 18,
                    color: isActive ? "#fbbf24" : "rgba(255,255,255,0.2)",
                  }}>{tab.icon}</div>
                  <span style={{ fontSize: 9, fontWeight: 700, color: isActive ? "#fbbf24" : "rgba(255,255,255,0.2)", fontFamily: "system-ui", letterSpacing: 0.4 }}>{tab.label}</span>
                  {ripple?.id === tab.id && (
                    <span style={{
                      position: "absolute",
                      left: "50%", top: "50%", transform: "translate(-50%, -50%)",
                      width: 80, height: 80, borderRadius: "50%",
                      background: "rgba(251,191,36,0.15)",
                      animation: "ripple 0.5s ease-out forwards",
                      pointerEvents: "none",
                    }} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <style>{`
        button { cursor: pointer; background: none; border: none; padding: 0; }
        button:active { transform: scale(0.88) !important; }
        @keyframes ripple { 0% { transform: scale(0); opacity: 1; } 100% { transform: scale(2.5); opacity: 0; } }
      `}</style>
    </div>
  );
}
