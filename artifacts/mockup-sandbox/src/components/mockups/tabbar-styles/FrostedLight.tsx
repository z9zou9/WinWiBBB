import { useState } from "react";

const tabs = [
  { id: "home",     icon: "⌂",  label: "Home" },
  { id: "clients",  icon: "👥", label: "Clients" },
  { id: "invoice",  icon: "🧾", label: "",      center: true },
  { id: "products", icon: "📦", label: "Products" },
  { id: "settings", icon: "⚙",  label: "Settings" },
];

export function FrostedLight() {
  const [active, setActive] = useState("home");

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden" style={{ background: "linear-gradient(160deg, #e8eaff 0%, #f4f5fb 40%, #eef0ff 100%)", minHeight: "260px" }}>
      {/* Mock background content */}
      <div className="flex-1 p-5 pb-0">
        <div className="rounded-2xl mb-3 h-20" style={{ background: "linear-gradient(135deg, #7c6ff7 0%, #5b21b6 100%)", opacity: 0.85 }} />
        <div className="grid grid-cols-3 gap-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="rounded-xl h-12" style={{ background: "rgba(124,111,247,0.1)", border: "1px solid rgba(124,111,247,0.15)" }} />
          ))}
        </div>
      </div>

      {/* Tab bar */}
      <div className="px-4 pb-4 pt-2">
        <div
          className="relative flex items-center justify-around rounded-[28px] px-2"
          style={{
            height: 68,
            background: "rgba(255,255,255,0.72)",
            backdropFilter: "blur(28px)",
            WebkitBackdropFilter: "blur(28px)",
            border: "1px solid rgba(255,255,255,0.9)",
            boxShadow: "0 8px 32px rgba(124,111,247,0.12), 0 2px 8px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.8)",
          }}
        >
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
                    background: isActive ? "#7c6ff7" : "rgba(124,111,247,0.12)",
                    border: isActive ? "none" : "1.5px solid rgba(124,111,247,0.3)",
                    boxShadow: isActive ? "0 6px 20px rgba(124,111,247,0.45)" : "none",
                    transform: isActive ? "scale(1)" : "scale(0.95)",
                    transition: "all 0.2s cubic-bezier(0.34,1.56,0.64,1)",
                    marginBottom: 24,
                    flexShrink: 0,
                    fontSize: 22,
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
                style={{
                  transition: "all 0.18s cubic-bezier(0.34,1.56,0.64,1)",
                  transform: isActive ? "scale(1.05)" : "scale(1)",
                }}
              >
                <div
                  style={{
                    width: 44, height: 32,
                    borderRadius: 10,
                    background: isActive ? "rgba(124,111,247,0.15)" : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.2s ease",
                    fontSize: 18,
                    color: isActive ? "#7c6ff7" : "#9ca3af",
                  }}
                >
                  {tab.icon}
                </div>
                <span style={{ fontSize: 9, fontWeight: 600, color: isActive ? "#7c6ff7" : "#9ca3af", fontFamily: "system-ui", letterSpacing: 0.2 }}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <style>{`
        button { cursor: pointer; background: none; border: none; padding: 0; }
        button:active { transform: scale(0.9) !important; }
      `}</style>
    </div>
  );
}
