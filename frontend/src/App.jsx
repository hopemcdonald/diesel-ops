import React, { useState } from "react";
import { Wrench, FileText, Receipt, Package, Users, Smartphone, LayoutDashboard, Search } from "lucide-react";
import { C, FONTS } from "./lib/theme.js";

import DashboardView from "./components/DashboardView.jsx";
import WorkOrdersView from "./components/WorkOrdersView.jsx";
import EstimatesView from "./components/EstimatesView.jsx";
import InvoicingView from "./components/InvoicingView.jsx";
import CustomersView from "./components/CustomersView.jsx";
import InventoryView from "./components/InventoryView.jsx";
import MobileMechanicView from "./components/MobileMechanicView.jsx";

const NAV = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard, Component: DashboardView },
  { key: "workorders", label: "Work Orders", icon: Wrench, Component: WorkOrdersView },
  { key: "estimates", label: "Estimates", icon: FileText, Component: EstimatesView },
  { key: "invoicing", label: "Invoicing", icon: Receipt, Component: InvoicingView },
  { key: "customers", label: "Customers & Fleets", icon: Users, Component: CustomersView },
  { key: "inventory", label: "Parts Inventory", icon: Package, Component: InventoryView },
  { key: "mobile", label: "Mobile Mechanic Mode", icon: Smartphone, Component: MobileMechanicView },
];

export default function App() {
  const [view, setView] = useState("dashboard");
  const active = NAV.find((n) => n.key === view);
  const Active = active.Component;

  return (
    <div style={{ background: C.bg, minHeight: "100vh", display: "flex", fontFamily: FONTS.body, color: C.text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
      `}</style>

      {/* Sidebar */}
      <div style={{ width: 220, background: C.panel, borderRight: `1px solid ${C.line}`, padding: "20px 0", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 18px 20px", borderBottom: `1px solid ${C.line}`, marginBottom: 10 }}>
          <Wrench size={18} color={C.amber} />
          <span style={{ fontFamily: FONTS.display, fontSize: 14, fontWeight: 600, letterSpacing: "0.04em" }}>DIESEL OPS</span>
        </div>
        {NAV.map((n) => (
          <div
            key={n.key} onClick={() => setView(n.key)}
            style={{
              display: "flex", alignItems: "center", gap: 10, padding: "10px 18px", cursor: "pointer",
              color: view === n.key ? C.amber : C.muted,
              background: view === n.key ? C.panelAlt : "transparent",
              borderLeft: view === n.key ? `2px solid ${C.amber}` : "2px solid transparent",
              fontSize: 12.5, fontFamily: FONTS.display, letterSpacing: "0.03em",
            }}
          >
            <n.icon size={15} />
            {n.label}
          </div>
        ))}
      </div>

      {/* Main */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 28px", borderBottom: `1px solid ${C.line}` }}>
          <span style={{ fontFamily: FONTS.display, fontSize: 15, letterSpacing: "0.03em" }}>{active.label}</span>
          <div style={{ display: "flex", alignItems: "center", gap: 8, background: C.panelAlt, border: `1px solid ${C.line}`, padding: "6px 10px" }}>
            <Search size={13} color={C.muted} />
            <span style={{ fontSize: 12, color: C.muted, fontFamily: FONTS.mono }}>Search customers, vehicles, WO#...</span>
          </div>
        </div>
        <div style={{ padding: "24px 28px" }}>
          <Active />
        </div>
      </div>
    </div>
  );
}
