import React from "react";
import { Plus } from "lucide-react";
import { C, FONTS, btnStyle } from "../lib/theme.js";
import { Panel, Badge } from "./ui.jsx";
import { api } from "../lib/api.js";
import { useApiData } from "../lib/useApiData.js";
import { MOCK_CUSTOMERS } from "../lib/mockData.js";

export default function CustomersView() {
  const { data: customers } = useApiData(api.customers.list, MOCK_CUSTOMERS);

  return (
    <Panel title="Customers & Fleet Profiles" action={<button style={btnStyle}><Plus size={13} /> New Profile</button>}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {customers.map((c) => (
          <div key={c.name} style={{ background: C.panelAlt, border: `1px solid ${C.line}`, padding: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontFamily: FONTS.display, fontSize: 14 }}>{c.name}</span>
              <Badge tone={c.type === "fleet" ? "steel" : "muted"}>{c.type === "fleet" ? "Fleet Account" : "Individual"}</Badge>
            </div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 6, fontFamily: FONTS.mono }}>
              {c.vehicles} vehicle{c.vehicles > 1 ? "s" : ""} on file
            </div>
            <div style={{ fontSize: 12.5, marginTop: 8 }}>{c.notes}</div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
