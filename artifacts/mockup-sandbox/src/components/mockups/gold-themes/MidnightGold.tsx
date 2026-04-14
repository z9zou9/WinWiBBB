const G = {
  bg:      "#05060f",
  card:    "#0c0e1e",
  card2:   "#111428",
  gold:    "#fde68a",
  goldDim: "rgba(253,230,138,0.6)",
  glow:    "rgba(253,230,138,0.15)",
  border:  "rgba(253,230,138,0.16)",
  muted:   "rgba(200,210,255,0.35)",
  name:    "Or Minuit",
};

const invoices = [
  { name: "Mehdi Khelifi",  amount: "67 200",  status: "Payé",    color: "#34d399" },
  { name: "Asma Zouari",    amount: "31 000",  status: "En attente", color: "#fde68a" },
  { name: "Bilal Ferhat",   amount: "14 500",  status: "Payé",    color: "#34d399" },
];

export function MidnightGold() {
  return (
    <div style={{ background: G.bg, minHeight: "100%", display: "flex", flexDirection: "column", fontFamily: "system-ui", color: "#fff", overflow: "hidden" }}>
      {/* Cool blue-gold ambient */}
      <div style={{ position: "absolute", top: -60, right: -40, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: -30, left: -30, width: 160, height: 160, borderRadius: "50%", background: "radial-gradient(circle, rgba(253,230,138,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ padding: "12px 20px 6px", display: "flex", justifyContent: "space-between", fontSize: 11, color: G.muted }}>
        <span>9:41</span><span>●●● WiFi 100%</span>
      </div>

      <div style={{ padding: "4px 20px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 11, color: G.muted, letterSpacing: 1.2, textTransform: "uppercase" }}>Tableau de bord</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: G.gold, letterSpacing: -0.5 }}>SnapInvoice</div>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: 13, background: G.card2, border: `1px solid rgba(99,102,241,0.3)`, display: "flex", alignItems: "center", justifyContent: "center" }}>🔔</div>
      </div>

      {/* Hero — cool midnight with gold accent */}
      <div style={{ margin: "0 16px 18px", borderRadius: 22, padding: "20px 22px", background: `linear-gradient(135deg, #12153a 0%, #0c0e28 50%, #080a1e 100%)`, border: `1.5px solid rgba(253,230,138,0.18)`, boxShadow: `0 8px 32px rgba(99,102,241,0.2), 0 0 0 1px rgba(253,230,138,0.06)`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -30, right: -30, width: 130, height: 130, borderRadius: "50%", background: "radial-gradient(circle, rgba(253,230,138,0.1) 0%, transparent 65%)" }} />
        <div style={{ fontSize: 12, color: G.goldDim, fontWeight: 600, marginBottom: 6, letterSpacing: 0.8, textTransform: "uppercase" }}>Revenus totaux</div>
        <div style={{ fontSize: 34, fontWeight: 900, color: G.gold, marginBottom: 4, letterSpacing: -1 }}>287 400 <span style={{ fontSize: 16, fontWeight: 600, opacity: 0.7 }}>DA</span></div>
        <div style={{ fontSize: 11, color: G.muted, marginBottom: 18 }}>↑ 19% vs mois dernier</div>
        <div style={{ display: "flex", gap: 24 }}>
          {[["10", "Factures"], ["7", "Payées"], ["3", "En attente"]].map(([n, l]) => (
            <div key={l}><div style={{ fontSize: 18, fontWeight: 800, color: G.gold }}>{n}</div><div style={{ fontSize: 10, color: G.muted }}>{l}</div></div>
          ))}
        </div>
        <button style={{ marginTop: 18, background: G.gold, color: "#05060f", border: "none", borderRadius: 14, padding: "9px 22px", fontWeight: 800, fontSize: 13, cursor: "pointer", boxShadow: "0 4px 16px rgba(253,230,138,0.35)", letterSpacing: 0.3 }}>
          + Nouvelle facture
        </button>
      </div>

      {/* Quick actions — deep blue-black with gold border */}
      <div style={{ margin: "0 16px 18px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
        {[["👥", "Clients"], ["📦", "Produits"], ["📊", "Rapport"]].map(([icon, label]) => (
          <div key={label} style={{ background: G.card2, border: `1px solid rgba(253,230,138,0.15)`, borderRadius: 16, padding: "14px 10px", textAlign: "center", boxShadow: `0 4px 14px rgba(99,102,241,0.1)` }}>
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
            <div key={inv.name} style={{ background: G.card, border: `1px solid rgba(99,102,241,0.15)`, borderRadius: 16, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ width: 36, height: 36, borderRadius: 12, background: "rgba(253,230,138,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, border: `1px solid rgba(253,230,138,0.15)` }}>🧾</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#e0e7ff" }}>{inv.name}</div>
                  <div style={{ fontSize: 11, color: G.muted }}>{inv.amount} DA</div>
                </div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 700, color: inv.color, background: `${inv.color}18`, borderRadius: 8, padding: "4px 10px" }}>{inv.status}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tab bar */}
      <div style={{ margin: "16px 12px 12px", borderRadius: 26, background: G.card, border: `1.5px solid rgba(253,230,138,0.22)`, height: 64, display: "flex", alignItems: "center", justifyContent: "space-around", padding: "0 8px", position: "relative", boxShadow: "0 8px 28px rgba(99,102,241,0.2)" }}>
        <div style={{ position: "absolute", top: 0, left: "10%", right: "10%", height: 1, background: "linear-gradient(90deg, transparent, rgba(253,230,138,0.6), transparent)" }} />
        {["⌂","👥","🧾","📦","⚙"].map((icon, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, ...(i===0 ? { color: G.gold } : { color: G.muted }), ...(i===2 ? { marginBottom: 24, background: G.gold, borderRadius: 16, width: 50, height: 50, justifyContent: "center", color: "#05060f", fontSize: 20, boxShadow: "0 4px 18px rgba(253,230,138,0.4)" } : { fontSize: 18 }) }}>
            {icon}
          </div>
        ))}
      </div>
    </div>
  );
}
