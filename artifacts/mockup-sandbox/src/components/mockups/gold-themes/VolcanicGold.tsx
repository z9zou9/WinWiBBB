const G = {
  bg:      "#080808",
  card:    "#111111",
  card2:   "#181818",
  gold:    "#fb923c",
  goldDim: "rgba(251,146,60,0.6)",
  glow:    "rgba(251,146,60,0.2)",
  border:  "rgba(251,146,60,0.2)",
  muted:   "rgba(255,200,160,0.35)",
  name:    "Or Volcanique",
};

const invoices = [
  { name: "Adel Mansouri",  amount: "94 700",  status: "Payé",    color: "#34d399" },
  { name: "Nadia Bensaid",  amount: "41 200",  status: "En attente", color: "#fb923c" },
  { name: "Omar Tlili",     amount: "18 000",  status: "Expiré",  color: "#f87171" },
];

export function VolcanicGold() {
  return (
    <div style={{ background: G.bg, minHeight: "100%", display: "flex", flexDirection: "column", fontFamily: "system-ui", color: "#fff", overflow: "hidden" }}>
      {/* Volcanic heat glow */}
      <div style={{ position: "absolute", bottom: 80, left: "30%", right: "30%", height: 200, background: "radial-gradient(ellipse, rgba(251,146,60,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ padding: "12px 20px 6px", display: "flex", justifyContent: "space-between", fontSize: 11, color: G.muted }}>
        <span>9:41</span><span>●●● WiFi 100%</span>
      </div>

      <div style={{ padding: "4px 20px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 11, color: G.muted, letterSpacing: 1.2, textTransform: "uppercase" }}>Tableau de bord</div>
          <div style={{ fontSize: 22, fontWeight: 800, background: "linear-gradient(90deg, #fb923c, #f97316)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: -0.5 }}>SnapInvoice</div>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: 13, background: G.card2, border: `1px solid ${G.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>🔔</div>
      </div>

      {/* Volcanic hero card */}
      <div style={{ margin: "0 16px 18px", borderRadius: 22, padding: "20px 22px", background: `linear-gradient(135deg, #1f0e06 0%, #150a04 60%, #0c0604 100%)`, border: `1.5px solid rgba(251,146,60,0.25)`, boxShadow: `0 8px 40px rgba(251,146,60,0.2), inset 0 1px 0 rgba(251,146,60,0.1)`, position: "relative", overflow: "hidden" }}>
        {/* Lava crack effect */}
        <div style={{ position: "absolute", bottom: -20, right: -10, width: "60%", height: "80%", background: "linear-gradient(135deg, transparent 40%, rgba(251,146,60,0.05) 100%)", pointerEvents: "none" }} />
        <div style={{ fontSize: 12, color: G.goldDim, fontWeight: 700, marginBottom: 6, letterSpacing: 1, textTransform: "uppercase" }}>Performance</div>
        <div style={{ fontSize: 34, fontWeight: 900, color: "#fdba74", marginBottom: 4, letterSpacing: -1 }}>748 900 <span style={{ fontSize: 16, fontWeight: 600, color: G.goldDim }}>DA</span></div>
        <div style={{ fontSize: 11, color: G.muted, marginBottom: 18 }}>🔥 Record du mois !</div>
        <div style={{ display: "flex", gap: 24 }}>
          {[["22", "Factures"], ["18", "Payées"], ["4", "En cours"]].map(([n, l]) => (
            <div key={l}><div style={{ fontSize: 18, fontWeight: 800, color: "#fdba74" }}>{n}</div><div style={{ fontSize: 10, color: G.muted }}>{l}</div></div>
          ))}
        </div>
        <button style={{ marginTop: 18, background: "linear-gradient(90deg, #fb923c, #ea580c)", color: "#fff", border: "none", borderRadius: 14, padding: "9px 22px", fontWeight: 800, fontSize: 13, cursor: "pointer", boxShadow: "0 4px 16px rgba(251,146,60,0.45)", letterSpacing: 0.3 }}>
          + Nouvelle facture
        </button>
      </div>

      {/* Quick actions */}
      <div style={{ margin: "0 16px 18px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
        {[["👥", "Clients"], ["📦", "Produits"], ["📊", "Rapport"]].map(([icon, label]) => (
          <div key={label} style={{ background: G.card2, border: `1px solid rgba(251,146,60,0.2)`, borderRadius: 16, padding: "14px 10px", textAlign: "center", boxShadow: `0 4px 14px rgba(251,146,60,0.08)` }}>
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
            <div key={inv.name} style={{ background: G.card, border: `1px solid rgba(251,146,60,0.12)`, borderRadius: 16, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ width: 36, height: 36, borderRadius: 12, background: "rgba(251,146,60,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, border: `1px solid rgba(251,146,60,0.15)` }}>🧾</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{inv.name}</div>
                  <div style={{ fontSize: 11, color: G.muted }}>{inv.amount} DA</div>
                </div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 700, color: inv.color, background: `${inv.color}18`, borderRadius: 8, padding: "4px 10px" }}>{inv.status}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tab bar */}
      <div style={{ margin: "16px 12px 12px", borderRadius: 26, background: G.card, border: `1.5px solid rgba(251,146,60,0.3)`, height: 64, display: "flex", alignItems: "center", justifyContent: "space-around", padding: "0 8px", position: "relative", boxShadow: "0 8px 28px rgba(251,146,60,0.18)" }}>
        <div style={{ position: "absolute", top: 0, left: "10%", right: "10%", height: 1, background: "linear-gradient(90deg, transparent, rgba(251,146,60,0.75), transparent)" }} />
        {["⌂","👥","🧾","📦","⚙"].map((icon, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, ...(i===0 ? { color: G.gold } : { color: G.muted }), ...(i===2 ? { marginBottom: 24, background: "linear-gradient(135deg, #fb923c, #ea580c)", borderRadius: 16, width: 50, height: 50, justifyContent: "center", color: "#fff", fontSize: 20, boxShadow: "0 4px 18px rgba(251,146,60,0.55)" } : { fontSize: 18 }) }}>
            {icon}
          </div>
        ))}
      </div>
    </div>
  );
}
