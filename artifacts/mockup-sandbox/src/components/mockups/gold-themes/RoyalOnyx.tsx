const G = {
  bg:      "#0c0810",
  card:    "#170f1e",
  card2:   "#1d1428",
  gold:    "#e9c46a",
  goldDim: "rgba(233,196,106,0.6)",
  glow:    "rgba(233,196,106,0.16)",
  border:  "rgba(233,196,106,0.18)",
  muted:   "rgba(220,200,255,0.35)",
  name:    "Onyx Royal",
};

const invoices = [
  { name: "Selma Ghezali",  amount: "56 400",  status: "Payé",    color: "#34d399" },
  { name: "Djamel Aït",     amount: "28 800",  status: "En attente", color: "#e9c46a" },
  { name: "Houda Laïd",     amount: "11 200",  status: "Payé",    color: "#34d399" },
];

export function RoyalOnyx() {
  return (
    <div style={{ background: G.bg, minHeight: "100%", display: "flex", flexDirection: "column", fontFamily: "system-ui", color: "#fff", overflow: "hidden" }}>
      {/* Royal purple-gold ambient */}
      <div style={{ position: "absolute", top: -50, left: -30, width: 220, height: 180, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(139,92,246,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: -20, right: -30, width: 180, height: 150, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(233,196,106,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ padding: "12px 20px 6px", display: "flex", justifyContent: "space-between", fontSize: 11, color: G.muted }}>
        <span>9:41</span><span>●●● WiFi 100%</span>
      </div>

      <div style={{ padding: "4px 20px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 11, color: G.muted, letterSpacing: 1.2, textTransform: "uppercase" }}>Tableau de bord</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: G.gold, letterSpacing: -0.5 }}>SnapInvoice</div>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: 13, background: G.card2, border: `1px solid rgba(139,92,246,0.3)`, display: "flex", alignItems: "center", justifyContent: "center" }}>🔔</div>
      </div>

      {/* Royal hero */}
      <div style={{ margin: "0 16px 18px", borderRadius: 22, padding: "20px 22px", background: `linear-gradient(135deg, #241830 0%, #1a1226 55%, #120c1e 100%)`, border: `1.5px solid rgba(233,196,106,0.2)`, boxShadow: `0 8px 40px rgba(139,92,246,0.18), 0 0 0 1px rgba(233,196,106,0.06)`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: "50%", height: "100%", background: "linear-gradient(135deg, transparent 30%, rgba(233,196,106,0.05) 100%)", pointerEvents: "none" }} />
        {/* Crown ornament */}
        <div style={{ fontSize: 20, marginBottom: 6 }}>👑</div>
        <div style={{ fontSize: 12, color: G.goldDim, fontWeight: 700, marginBottom: 6, letterSpacing: 1.2, textTransform: "uppercase" }}>Revenus royaux</div>
        <div style={{ fontSize: 34, fontWeight: 900, color: G.gold, marginBottom: 4, letterSpacing: -1 }}>415 200 <span style={{ fontSize: 16, fontWeight: 600, opacity: 0.65 }}>DA</span></div>
        <div style={{ fontSize: 11, color: G.muted, marginBottom: 18 }}>↑ 24% vs mois dernier</div>
        <div style={{ display: "flex", gap: 24 }}>
          {[["16", "Factures"], ["13", "Payées"], ["3", "En attente"]].map(([n, l]) => (
            <div key={l}><div style={{ fontSize: 18, fontWeight: 800, color: G.gold }}>{n}</div><div style={{ fontSize: 10, color: G.muted }}>{l}</div></div>
          ))}
        </div>
        <button style={{ marginTop: 18, background: `linear-gradient(90deg, ${G.gold}, #d4a853)`, color: "#120c1e", border: "none", borderRadius: 14, padding: "9px 22px", fontWeight: 800, fontSize: 13, cursor: "pointer", boxShadow: "0 4px 16px rgba(233,196,106,0.35)", letterSpacing: 0.3 }}>
          + Nouvelle facture
        </button>
      </div>

      {/* Quick actions — purple-dark with gold trim */}
      <div style={{ margin: "0 16px 18px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
        {[["👥", "Clients"], ["📦", "Produits"], ["📊", "Rapport"]].map(([icon, label]) => (
          <div key={label} style={{ background: G.card2, border: `1px solid rgba(139,92,246,0.2)`, borderRadius: 16, padding: "14px 10px", textAlign: "center", boxShadow: `0 4px 14px rgba(139,92,246,0.1)` }}>
            <div style={{ fontSize: 22, marginBottom: 6 }}>{icon}</div>
            <div style={{ fontSize: 11, color: G.goldDim, fontWeight: 600 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Recent */}
      <div style={{ margin: "0 16px", flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: G.gold }}>Récentes</span>
          <span style={{ fontSize: 11, color: G.muted }}>Voir tout →</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {invoices.map((inv) => (
            <div key={inv.name} style={{ background: G.card, border: `1px solid rgba(139,92,246,0.15)`, borderRadius: 16, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ width: 36, height: 36, borderRadius: 12, background: "rgba(233,196,106,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, border: `1px solid rgba(233,196,106,0.15)` }}>🧾</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#e9d8ff" }}>{inv.name}</div>
                  <div style={{ fontSize: 11, color: G.muted }}>{inv.amount} DA</div>
                </div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 700, color: inv.color, background: `${inv.color}18`, borderRadius: 8, padding: "4px 10px" }}>{inv.status}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tab bar — purple-gold */}
      <div style={{ margin: "16px 12px 12px", borderRadius: 26, padding: "1.5px", background: "linear-gradient(90deg, rgba(139,92,246,0.5), rgba(233,196,106,0.5), rgba(139,92,246,0.5))", boxShadow: "0 8px 28px rgba(139,92,246,0.2)" }}>
        <div style={{ background: "rgba(12,8,16,0.97)", borderRadius: 24, height: 62, display: "flex", alignItems: "center", justifyContent: "space-around", padding: "0 8px", position: "relative" }}>
          <div style={{ position: "absolute", top: 0, left: "10%", right: "10%", height: 1, background: "linear-gradient(90deg, transparent, rgba(233,196,106,0.6), transparent)" }} />
          {["⌂","👥","🧾","📦","⚙"].map((icon, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, ...(i===0 ? { color: G.gold } : { color: G.muted }), ...(i===2 ? { marginBottom: 24, background: `linear-gradient(135deg, ${G.gold}, #d4a853)`, borderRadius: 16, width: 50, height: 50, justifyContent: "center", color: "#120c1e", fontSize: 20, boxShadow: `0 4px 18px rgba(233,196,106,0.45)` } : { fontSize: 18 }) }}>
              {icon}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
