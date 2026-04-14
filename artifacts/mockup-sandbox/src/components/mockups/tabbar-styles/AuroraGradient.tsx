import { useState, useEffect } from "react";

const tabs = [
  { id: "home",     icon: "⌂",  label: "Home" },
  { id: "clients",  icon: "👥", label: "Clients" },
  { id: "invoice",  icon: "🧾", label: "",      center: true },
  { id: "products", icon: "📦", label: "Products" },
  { id: "settings", icon: "⚙",  label: "Settings" },
];

const COLORS: Record<string, string> = {
  home: "#7c6ff7", clients: "#34d399", invoice: "#f59e0b", products: "#06b6d4", settings: "#f43f5e",
};

export function AuroraGradient() {
  const [active, setActive] = useState("home");
  const [hue, setHue] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setHue(h => (h + 0.4) % 360), 16);
    return () => clearInterval(id);
  }, []);

  const activeColor = COLORS[active];

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden" style={{ background: "linear-gradient(160deg, #080a14 0%, #0c0e1a 100%)", minHeight: "260px" }}>
      {/* Animated aurora background */}
      <div style={{
        position: "absolute", inset: 0,
        background: `radial-gradient(ellipse at 30% 20%, hsla(${hue},70%,55%,0.12) 0%, transparent 55%), radial-gradient(ellipse at 70% 60%, hsla(${(hue+120)%360},70%,55%,0.1) 0%, transparent 50%)`,
        transition: "background 0.05s linear",
      }} />

      {/* Content */}
      <div className="flex-1 p-5 pb-0 relative">
        <div className="rounded-2xl mb-3 h-20" style={{ background: `linear-gradient(135deg, ${activeColor}88, ${activeColor}44)`, border: `1px solid ${activeColor}44`, transition: "all 0.4s ease" }} />
        <div className="grid grid-cols-3 gap-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="rounded-xl h-12" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }} />
          ))}
        </div>
      </div>

      {/* Tab bar with animated gradient border */}
      <div className="px-4 pb-4 pt-2">
        {/* Gradient border wrapper */}
        <div style={{
          borderRadius: 30,
          padding: 1.5,
          background: `linear-gradient(${hue}deg, #7c6ff7, #34d399, #f59e0b, #06b6d4, #f43f5e, #7c6ff7)`,
          boxShadow: `0 8px 32px ${activeColor}44, 0 2px 8px rgba(0,0,0,0.4)`,
          transition: "box-shadow 0.3s ease",
        }}>
          <div
            className="flex items-center justify-around rounded-[28px] px-2"
            style={{
              height: 66,
              background: "rgba(8,10,20,0.88)",
              backdropFilter: "blur(28px)",
              WebkitBackdropFilter: "blur(28px)",
              borderRadius: 28,
            }}
          >
            {tabs.map((tab) => {
              const isActive = active === tab.id;
              const color = COLORS[tab.id];
              if (tab.center) {
                return (
                  <button key={tab.id} onClick={() => setActive(tab.id)}
                    className="flex items-center justify-center"
                    style={{
                      width: 54, height: 54, borderRadius: 18,
                      background: isActive ? `${color}` : "rgba(255,255,255,0.05)",
                      border: `1.5px solid ${isActive ? color + "80" : "rgba(255,255,255,0.1)"}`,
                      boxShadow: isActive ? `0 0 24px ${color}66, 0 6px 16px ${color}44` : "none",
                      transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)",
                      marginBottom: 24, flexShrink: 0, fontSize: 22,
                    }}
                  >{tab.icon}</button>
                );
              }
              return (
                <button key={tab.id} onClick={() => setActive(tab.id)}
                  className="flex flex-col items-center justify-center gap-1 flex-1"
                  style={{ transition: "transform 0.2s cubic-bezier(0.34,1.56,0.64,1)", transform: isActive ? "scale(1.08)" : "scale(1)" }}
                >
                  <div style={{
                    width: 44, height: 32, borderRadius: 10,
                    background: isActive ? `${color}25` : "transparent",
                    boxShadow: isActive ? `0 0 14px ${color}50` : "none",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.25s ease", fontSize: 18,
                    color: isActive ? color : "rgba(255,255,255,0.28)",
                  }}>{tab.icon}</div>
                  <span style={{ fontSize: 9, fontWeight: 700, color: isActive ? color : "rgba(255,255,255,0.28)", fontFamily: "system-ui", letterSpacing: 0.3 }}>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <style>{`button { cursor: pointer; background: none; border: none; padding: 0; } button:active { transform: scale(0.86) !important; }`}</style>
    </div>
  );
}
