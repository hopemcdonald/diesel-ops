import React from "react";
import { C, FONTS } from "../lib/theme.js";

export function Badge({ children, tone }) {
  const colors = { green: C.green, amber: C.amber, rust: C.rust, steel: C.steel, muted: C.muted };
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5,
      color: colors[tone] || C.text, fontFamily: FONTS.mono,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: colors[tone] || C.muted }} />
      {children}
    </span>
  );
}

export function Panel({ title, action, children }) {
  return (
    <div style={{ background: C.panel, border: `1px solid ${C.line}`, padding: 20, marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div style={{ fontFamily: FONTS.display, fontSize: 12, letterSpacing: "0.1em", color: C.muted, textTransform: "uppercase" }}>
          {title}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

export function Table({ columns, rows, renderRow }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${C.line}` }}>
            {columns.map((h) => (
              <th key={h} style={{
                textAlign: "left", padding: "8px 10px", color: C.muted, fontWeight: 500,
                fontFamily: FONTS.display, fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase",
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{rows.map(renderRow)}</tbody>
      </table>
    </div>
  );
}
