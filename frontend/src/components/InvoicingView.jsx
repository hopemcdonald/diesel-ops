import React from "react";
import { Plus } from "lucide-react";
import { C, FONTS, btnStyle, statusTone } from "../lib/theme.js";
import { Panel, Badge, Table } from "./ui.jsx";
import { api } from "../lib/api.js";
import { useApiData } from "../lib/useApiData.js";
import { MOCK_INVOICES } from "../lib/mockData.js";

export default function InvoicingView() {
  const { data: invoices } = useApiData(api.invoices.list, MOCK_INVOICES);

  return (
    <Panel title="Invoicing" action={<button style={btnStyle}><Plus size={13} /> New Invoice</button>}>
      <Table
        columns={["Invoice#", "Customer", "Amount", "Status", "Due"]}
        rows={invoices}
        renderRow={(i) => (
          <tr key={i.id} style={{ borderBottom: `1px solid ${C.line}` }}>
            <td style={{ padding: 10, fontFamily: FONTS.mono }}>{i.id}</td>
            <td style={{ padding: 10 }}>{i.customer_name}</td>
            <td style={{ padding: 10, fontFamily: FONTS.mono }}>${(i.amount_cents / 100).toLocaleString()}</td>
            <td style={{ padding: 10 }}><Badge tone={statusTone(i.status)}>{i.status}</Badge></td>
            <td style={{ padding: 10, color: C.muted, fontFamily: FONTS.mono }}>{i.due_date}</td>
          </tr>
        )}
      />
    </Panel>
  );
}
