const G = {
  bg:      "#0d0b06",
  card:    "#1a1508",
  card2:   "#221d0a",
  gold:    "#fbbf24",
  goldDim: "rgba(251,191,36,0.55)",
  glow:    "rgba(251,191,36,0.22)",
  border:  "rgba(251,191,36,0.2)",
  muted:   "rgba(255,255,255,0.28)",
  sub:     "rgba(255,255,255,0.14)",
  name:    "Or Liquide Pur",
};

const invoices = [
  { name: "Samir Boudiaf",  amount: "45 000",  status: "Payé",    color: "#34d399" },
  { name: "Rania Amrani",   amount: "12 800",  status: "En attente", color: "#fbbf24" },
  { name: "Fares Mazouz",   amount: "7 200",   status: "Payé",    color: "#34d399" },
];

export function PureLiquidGold() {
  return (
    <div style={{ background: G.bg, minHeight: "100%", display: "flex", flexDirection: "column", fontFamily: "system-ui", color: "#fff", overflow: "hidden" }}>
      {/* Status bar */}
      <div style={{ padding: "12px 20px 6px", display: "flex", justifyContent: "space-between", fontSize: 11, color: G.muted }}>
        <span>9:41</span><span>●●● WiFi 100%</span>
      </div>

      {/* Header */}
      <div style={{ padding: "4px 20px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 11, color: G.muted, letterSpacing: 1, textTransform: "uppercase" }}>Tableau de bord</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: G.gold, letterSpacing: -0.5 }}>SnapInvoice</div>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: 13, background: G.card2, border: `1px solid ${G.border}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 12px ${G.glow}` }}>
          🔔
        </div>
      </div>

      {/* Hero card */}
      <div style={{ margin: "0 16px 18px", borderRadius: 22, padding: "20px 22px", background: `linear-gradient(135deg, #2a1f04 0%, #1a1308 60%, #0d0b06 100%)`, border: `1.5px solid ${G.border}`, boxShadow: `0 8px 32px ${G.glow}, inset 0 1px 0 rgba(251,191,36,0.1)`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -20, right: -20, width: 120, height: 120, borderRadius: "50%", background: `radial-gradient(circle, rgba(251,191,36,0.18) 0%, transparent 70%)` }} />
        <div style={{ fontSize: 12, color: G.goldDim, fontWeight: 600, marginBottom: 6, letterSpacing: 0.5 }}>TOTAL DU MOIS</div>
        <div style={{ fontSize: 34, fontWeight: 900, color: G.gold, marginBottom: 4, letterSpacing: -1 }}>324 500 <span style={{ fontSize: 16, fontWeight: 600 }}>DA</span></div>
        <div style={{ fontSize: 11, color: G.muted, marginBottom: 18 }}>↑ 12% vs mois dernier</div>
        <div style={{ display: "flex", gap: 20 }}>
          {[["12", "Factures"], ["8", "Payées"], ["4", "En attente"]].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>{n}</div>
              <div style={{ fontSize: 10, color: G.muted }}>{l}</div>
            </div>
          ))}
        </div>
        <button style={{ marginTop: 18, background: G.gold, color: "#1a1508", border: "none", borderRadius: 14, padding: "9px 20px", fontWeight: 800, fontSize: 13, cursor: "pointer", boxShadow: `0 4px 16px rgba(251,191,36,0.45)`, letterSpacing: 0.3 }}>
          + Nouvelle facture
        </button>
      </div>

      {/* Quick actions */}
      <div style={{ margin: "0 16px 18px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
        {[["👥", "Clients"], ["📦", "Produits"], ["📊", "Rapport"]].map(([icon, label]) => (
          <div key={label} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 16, padding: "14px 10px", textAlign: "center", boxShadow: `0 4px 16px ${G.glow}` }}>
            <div style={{ fontSize: 22, marginBottom: 6 }}>{icon}</div>
            <div style={{ fontSize: 11, color: G.goldDim, fontWeight: 600 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Recent invoices */}
      <div style={{ margin: "0 16px", flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: G.gold }}>Récentes</span>
          <span style={{ fontSize: 11, color: G.muted }}>Voir tout →</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {invoices.map((inv) => (
            <div key={inv.name} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 16, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ width: 36, height: 36, borderRadius: 12, background: `rgba(251,191,36,0.12)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, border: `1px solid ${G.border}` }}>🧾</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{inv.name}</div>
                  <div style={{ fontSize: 11, color: G.muted }}>{inv.amount} DA</div>
                </div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 700, color: inv.color, background: `${inv.color}18`, borderRadius: 8, padding: "4px 10px", border: `1px solid ${inv.color}33` }}>{inv.status}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tab bar */}
      <div style={{ margin: "16px 12px 12px", borderRadius: 26, padding: "1.5px", background: "linear-gradient(90deg, rgba(251,191,36,0.6), rgba(180,130,20,0.4), rgba(251,191,36,0.6))", boxShadow: `0 8px 28px rgba(251,191,36,0.28)` }}>
        <div style={{ background: "rgba(13,11,6,0.96)", borderRadius: 24, height: 62, display: "flex", alignItems: "center", justifyContent: "space-around", padding: "0 8px", position: "relative" }}>
          <div style={{ position: "absolute", top: 0, left: "10%", right: "10%", height: 1, background: "linear-gradient(90deg, transparent, rgba(251,191,36,0.7), transparent)" }} />
          {["⌂","👥","🧾","📦","⚙"].map((icon, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, ...(i===0 ? { color: G.gold } : { color: G.muted }), ...(i===2 ? { marginBottom: 24, background: G.gold, borderRadius: 16, width: 50, height: 50, justifyContent: "center", color: "#1a1508", fontSize: 20, boxShadow: `0 4px 18px rgba(251,191,36,0.6)` } : { fontSize: 18 }) }}>
              {icon}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
