import { useState } from "react";

const tabs = [
  { id: "home",     icon: "⌂",  label: "Home" },
  { id: "clients",  icon: "👥", label: "Clients" },
  { id: "invoice",  icon: "🧾", label: "",      center: true },
  { id: "products", icon: "📦", label: "Products" },
  { id: "settings", icon: "⚙",  label: "Settings" },
];

export function NeumorphicGlass() {
  const [active, setActive] = useState("home");
  const [pressed, setPressed] = useState<string | null>(null);

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden" style={{ background: "#e8eaef", minHeight: "260px" }}>
      {/* Content */}
      <div className="flex-1 p-5 pb-0">
        <div className="rounded-2xl mb-3 h-20" style={{
          background: "#e8eaef",
          boxShadow: "8px 8px 20px rgba(163,167,185,0.6), -6px -6px 16px rgba(255,255,255,0.9)",
          border: "1px solid rgba(255,255,255,0.5)",
        }} />
        <div className="grid grid-cols-3 gap-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="rounded-xl h-12" style={{
              background: "#e8eaef",
              boxShadow: "4px 4px 10px rgba(163,167,185,0.5), -3px -3px 8px rgba(255,255,255,0.8)",
            }} />
          ))}
        </div>
      </div>

      {/* Tab bar */}
      <div className="px-4 pb-4 pt-2">
        <div
          className="flex items-center justify-around rounded-[28px] px-2"
          style={{
            height: 68,
            background: "rgba(232,234,239,0.85)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.7)",
            boxShadow: "8px 8px 24px rgba(163,167,185,0.55), -6px -6px 18px rgba(255,255,255,0.9), inset 0 1px 0 rgba(255,255,255,0.8)",
          }}
        >
          {tabs.map((tab) => {
            const isActive = active === tab.id;
            const isP = pressed === tab.id;
            if (tab.center) {
              return (
                <button
                  key={tab.id}
                  onClick={() => setActive(tab.id)}
                  onMouseDown={() => setPressed(tab.id)}
                  onMouseUp={() => setPressed(null)}
                  style={{
                    width: 54, height: 54, borderRadius: 18,
                    background: "#e8eaef",
                    border: "1px solid rgba(255,255,255,0.6)",
                    boxShadow: isP
                      ? "inset 4px 4px 10px rgba(163,167,185,0.6), inset -3px -3px 8px rgba(255,255,255,0.8)"
                      : isActive
                      ? "inset 3px 3px 8px rgba(163,167,185,0.5), inset -2px -2px 6px rgba(255,255,255,0.7), 0 0 16px rgba(124,111,247,0.3)"
                      : "5px 5px 14px rgba(163,167,185,0.55), -4px -4px 12px rgba(255,255,255,0.9)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.15s ease",
                    marginBottom: 24, flexShrink: 0, fontSize: 22,
                    color: isActive ? "#7c6ff7" : "#9ca3af",
                    transform: isP ? "scale(0.93)" : "scale(1)",
                  }}
                >{tab.icon}</button>
              );
            }
            return (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                onMouseDown={() => setPressed(tab.id)}
                onMouseUp={() => setPressed(null)}
                className="flex flex-col items-center justify-center gap-1 flex-1"
                style={{ transition: "transform 0.15s ease", transform: isP ? "scale(0.92)" : "scale(1)" }}
              >
                <div style={{
                  width: 44, height: 32, borderRadius: 12,
                  background: "#e8eaef",
                  boxShadow: isActive
                    ? "inset 3px 3px 7px rgba(163,167,185,0.5), inset -2px -2px 5px rgba(255,255,255,0.8)"
                    : "3px 3px 8px rgba(163,167,185,0.45), -2px -2px 6px rgba(255,255,255,0.85)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.2s ease", fontSize: 18,
                  color: isActive ? "#7c6ff7" : "#adb5c4",
                }}>{tab.icon}</div>
                <span style={{ fontSize: 9, fontWeight: 600, color: isActive ? "#7c6ff7" : "#adb5c4", fontFamily: "system-ui" }}>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <style>{`button { cursor: pointer; background: none; border: none; padding: 0; }`}</style>
    </div>
  );
}
