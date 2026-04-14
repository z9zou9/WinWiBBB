const G = {
  bg:      "#110805",
  card:    "#1e0f07",
  card2:   "#271408",
  gold:    "#f59e0b",
  goldDim: "rgba(245,158,11,0.55)",
  glow:    "rgba(245,158,11,0.2)",
  border:  "rgba(245,158,11,0.18)",
  muted:   "rgba(255,220,170,0.35)",
  name:    "Cognac Doré",
};

const invoices = [
  { name: "Karim Hadjadj",  amount: "88 000",  status: "Payé",    color: "#34d399" },
  { name: "Lila Ounis",     amount: "23 500",  status: "En attente", color: "#f59e0b" },
  { name: "Yacine Brahim",  amount: "9 800",   status: "Expiré",  color: "#f87171" },
];

export function CognacGold() {
  return (
    <div style={{ background: G.bg, minHeight: "100%", display: "flex", flexDirection: "column", fontFamily: "system-ui", color: "#fff", overflow: "hidden" }}>
      {/* Warm ambient glow top */}
      <div style={{ position: "absolute", top: -40, left: "20%", right: "20%", height: 140, background: "radial-gradient(ellipse, rgba(245,158,11,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ padding: "12px 20px 6px", display: "flex", justifyContent: "space-between", fontSize: 11, color: G.muted }}>
        <span>9:41</span><span>●●● WiFi 100%</span>
      </div>

      <div style={{ padding: "4px 20px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 11, color: G.muted, letterSpacing: 1, textTransform: "uppercase" }}>Tableau de bord</div>
          <div style={{ fontSize: 22, fontWeight: 800, background: "linear-gradient(90deg, #f59e0b, #fcd34d)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: -0.5 }}>SnapInvoice</div>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: 13, background: G.card2, border: `1px solid ${G.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>🔔</div>
      </div>

      {/* Cognac-tinted hero */}
      <div style={{ margin: "0 16px 18px", borderRadius: 22, padding: "20px 22px", background: `linear-gradient(135deg, #2d1a06 0%, #1e1004 100%)`, border: `1.5px solid rgba(245,158,11,0.25)`, boxShadow: `0 8px 32px rgba(245,158,11,0.18), inset 0 1px 0 rgba(245,158,11,0.12)`, position: "relative", overflow: "hidden" }}>
        {/* Warm leather texture lines */}
        <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "45%", background: "linear-gradient(135deg, transparent 30%, rgba(245,158,11,0.06) 100%)", pointerEvents: "none" }} />
        <div style={{ fontSize: 12, color: G.goldDim, fontWeight: 700, marginBottom: 6, letterSpacing: 1, textTransform: "uppercase" }}>Chiffre du mois</div>
        <div style={{ fontSize: 34, fontWeight: 900, color: "#fcd34d", marginBottom: 4, letterSpacing: -1 }}>512 300 <span style={{ fontSize: 16, fontWeight: 600, color: G.goldDim }}>DA</span></div>
        <div style={{ fontSize: 11, color: G.muted, marginBottom: 18 }}>↑ 8% vs mois dernier</div>
        <div style={{ display: "flex", gap: 24 }}>
          {[["15", "Factures"], ["11", "Payées"], ["4", "En cours"]].map(([n, l]) => (
            <div key={l}><div style={{ fontSize: 18, fontWeight: 800, color: "#fcd34d" }}>{n}</div><div style={{ fontSize: 10, color: G.muted }}>{l}</div></div>
          ))}
        </div>
        <button style={{ marginTop: 18, background: "linear-gradient(90deg, #f59e0b, #d97706)", color: "#1a0804", border: "none", borderRadius: 14, padding: "9px 22px", fontWeight: 800, fontSize: 13, cursor: "pointer", boxShadow: "0 4px 16px rgba(245,158,11,0.4)", letterSpacing: 0.3 }}>
          + Nouvelle facture
        </button>
      </div>

      {/* Quick actions — warm amber cards */}
      <div style={{ margin: "0 16px 18px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
        {[["👥", "Clients"], ["📦", "Produits"], ["📊", "Rapport"]].map(([icon, label]) => (
          <div key={label} style={{ background: G.card2, border: `1px solid rgba(245,158,11,0.2)`, borderRadius: 16, padding: "14px 10px", textAlign: "center", boxShadow: `0 4px 14px rgba(245,158,11,0.1)` }}>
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
            <div key={inv.name} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 16, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ width: 36, height: 36, borderRadius: 12, background: "rgba(245,158,11,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, border: `1px solid rgba(245,158,11,0.2)` }}>🧾</div>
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
      <div style={{ margin: "16px 12px 12px", borderRadius: 26, background: G.card, border: `1.5px solid rgba(245,158,11,0.3)`, height: 64, display: "flex", alignItems: "center", justifyContent: "space-around", padding: "0 8px", position: "relative", boxShadow: "0 8px 28px rgba(245,158,11,0.2)" }}>
        <div style={{ position: "absolute", top: 0, left: "10%", right: "10%", height: 1, background: "linear-gradient(90deg, transparent, rgba(245,158,11,0.7), transparent)" }} />
        {["⌂","👥","🧾","📦","⚙"].map((icon, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, ...(i===0 ? { color: G.gold } : { color: G.muted }), ...(i===2 ? { marginBottom: 24, background: "linear-gradient(135deg, #f59e0b, #d97706)", borderRadius: 16, width: 50, height: 50, justifyContent: "center", color: "#1a0804", fontSize: 20, boxShadow: "0 4px 18px rgba(245,158,11,0.55)" } : { fontSize: 18 }) }}>
            {icon}
          </div>
        ))}
      </div>
    </div>
  );
}
