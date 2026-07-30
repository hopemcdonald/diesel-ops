import React from "react";
import { Wrench, Receipt, Package, Users } from "lucide-react";
import { C, FONTS } from "../lib/theme.js";
import { Panel, Badge, Table } from "./ui.jsx";
import { statusTone } from "../lib/theme.js";
import { api } from "../lib/api.js";
import { useApiData } from "../lib/useApiData.js";
import { MOCK_WORK_ORDERS, MOCK_SUMMARY } from "../lib/mockData.js";

export default function DashboardView() {
  const { data: summary } = useApiData(api.dashboard.summary, MOCK_SUMMARY);
  const { data: workOrders } = useApiData(api.workOrders.list, MOCK_WORK_ORDERS);

  const stats = [
    { label: "Open Work Orders", value: summary.open_work_orders, icon: Wrench, tone: C.amber },
    { label: "Outstanding A/R", value: `$${(summary.outstanding_ar_cents / 100).toLocaleString()}`, icon: Receipt, tone: C.rust },
    { label: "Low Stock Parts", value: summary.low_stock_parts, icon: Package, tone: C.rust },
    { label: "Downtime (30d)", value: `${summary.downtime_days_30d}d`, icon: Users, tone: C.steel },
  ];

  const openOrders = workOrders.filter((w) => w.status !== "completed");

  return (
    <>
      <div style={{ display: "flex", gap: 14, marginBottom: 16, flexWrap: "wrap" }}>
        {stats.map((s) => (
          <div key={s.label} style={{ background: C.panel, border: `1px solid ${C.line}`, padding: 18, flex: 1, minWidth: 160 }}>
            <s.icon size={16} color={s.tone} />
            <div style={{ fontFamily: FONTS.mono, fontSize: 26, marginTop: 10 }}>{s.value}</div>
            <div style={{ fontSize: 11.5, color: C.muted, marginTop: 4, fontFamily: FONTS.display, letterSpacing: "0.04em", textTransform: "uppercase" }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
      <Panel title="Today's Priority Jobs">
        <Table
          columns={["WO#", "Customer", "Vehicle", "Tech", "Status", "Priority"]}
          rows={openOrders}
          renderRow={(w) => (
            <tr key={w.id} style={{ borderBottom: `1px solid ${C.line}` }}>
              <td style={{ padding: 10, fontFamily: FONTS.mono }}>{w.id}</td>
              <td style={{ padding: 10 }}>{w.customer_name}</td>
              <td style={{ padding: 10, color: C.muted }}>{w.unit_number ? `${w.unit_number} — ` : ""}{w.make} {w.model}</td>
              <td style={{ padding: 10 }}>{w.technician_name || "Unassigned"}</td>
              <td style={{ padding: 10 }}><Badge tone={statusTone(w.status)}>{w.status.replace("_", " ")}</Badge></td>
              <td style={{ padding: 10 }}><Badge tone={statusTone(w.priority)}>{w.priority}</Badge></td>
            </tr>
          )}
        />
      </Panel>
    </>
  );
}
