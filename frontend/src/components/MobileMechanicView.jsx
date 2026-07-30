import React from "react";
import { Clock, CheckCircle2, Camera } from "lucide-react";
import { C, FONTS, btnStyle } from "../lib/theme.js";

export default function MobileMechanicView() {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "10px 0" }}>
      <div style={{
        width: 320, background: C.panel, border: `1px solid ${C.line}`, borderRadius: 18,
        padding: "18px 16px", boxShadow: "0 0 0 6px #0A0C0D",
      }}>
        <div style={{ textAlign: "center", fontFamily: FONTS.display, fontSize: 11, color: C.muted, letterSpacing: "0.1em", marginBottom: 14 }}>
          MOBILE MECHANIC · JOB CARD
        </div>
        <div style={{ background: C.panelAlt, padding: 12, marginBottom: 12 }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 13 }}>WO-2291 · TRK-012</div>
          <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>Freightliner Cascadia — Hansen Freight</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8 }}>
            <Clock size={12} color={C.amber} />
            <span style={{ fontFamily: FONTS.mono, fontSize: 12, color: C.amber }}>On site — 42:18 elapsed</span>
          </div>
        </div>
        <div style={{ fontSize: 11.5, color: C.muted, fontFamily: FONTS.display, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>
          Checklist
        </div>
        {["Confirm fault codes on scanner", "Inspect turbo & EGR lines", "Photograph failed components", "Log parts used"].map((item, i) => (
          <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, fontSize: 12.5 }}>
            <CheckCircle2 size={14} color={i < 2 ? C.green : C.line} />
            <span style={{ color: i < 2 ? C.text : C.muted, textDecoration: i < 2 ? "line-through" : "none" }}>{item}</span>
          </div>
        ))}
        <div style={{ display: "flex", gap: 8, margin: "12px 0" }}>
          <div style={{ flex: 1, background: C.panelAlt, border: `1px dashed ${C.line}`, height: 54, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Camera size={16} color={C.muted} />
          </div>
          <div style={{ flex: 1, background: C.panelAlt, border: `1px dashed ${C.line}`, height: 54, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Camera size={16} color={C.muted} />
          </div>
        </div>
        <div style={{ fontSize: 11.5, color: C.muted, fontFamily: FONTS.display, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 6 }}>
          Tech Notes
        </div>
        <div style={{ background: C.panelAlt, padding: 10, fontSize: 12.5, color: C.text, minHeight: 50, border: `1px solid ${C.line}` }}>
          Turbo shows visible shaft play. EGR cooler cracked at weld seam — recommend replacement, not repair. Customer notified of extended timeline.
        </div>
        <button style={{ ...btnStyle, width: "100%", justifyContent: "center", marginTop: 14 }}>
          Submit &amp; Notify Shop
        </button>
      </div>
    </div>
  );
}
