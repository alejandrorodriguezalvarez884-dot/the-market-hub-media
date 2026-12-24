// What Nico does not know yet: volume, how many shares change hands. Nvidia's first 15 minutes of the session (three 5-minute bars
// from 14:30 UTC): 21,779,403 shares on Thu 24 Dec 2026 against 52,969,313 on Fri 18 Dec (Yahoo Finance, data/vol-NVDA-5m.json, read
// 14:47 UTC). Thursday's session closes at 13:00 New York (NYSE), three and a half hours instead of six and a half. "Holiday volume
// is light, so moves can look bigger than they really are" (24/7 Wall St., 24 Dec).
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, Frame, In, Logo, SKY, ease } from "../../../remotion/src/series/nico/nico";

const head = { display: "block", fontFamily: "JetBrains Mono, monospace", fontWeight: 700, fontSize: 16, color: "#6b668f", letterSpacing: "0.04em" } as const;
export default () => {
  const g = ease(useProgress("viernes.", 1.2));
  const bar = (n: number, max: number) => Math.max(6, (n / max) * 460 * g);
  return (
    <Frame day={10} purse={{ worth: "2.133 €", note: "+12,3 %", tone: "g" }} mood="think" title={<>Lo que Nico <span className="y">aún no sabe</span></>} src="Nvidia, primeros 15 min. de sesión. Yahoo Finance; 24/7 Wall St.; NYSE.">
      <In say="volumen," how="rise" className="card" style={{ left: 0, top: 0, width: 850, padding: "12px 22px" }}>
        <span style={head}>EL VOLUMEN</span>
        <span style={{ display: "block", fontWeight: 800, fontSize: 30, lineHeight: 1.15, letterSpacing: "-0.02em" }}>Nico creía que el precio lo pone la empresa. Lo ponen los que compran y venden. Y hoy hay menos.</span>
      </In>
      <In say="cuarto" how="rise" className="card dark" style={{ left: 0, top: 160, width: 850, padding: "12px 22px" }}>
        <span style={{ ...head, color: AMBER }}><Logo name="nvidia" size={24} /> &nbsp;ACCIONES EN LOS PRIMEROS 15 MINUTOS</span>
        {([["VIE 18", 52969313, "53,0 millones", "#b9b4dc"], ["HOY", 21779403, "21,8 millones", SKY]] as [string, number, string, string][]).map(([d, n, txt, color], i) => (
          <div key={d} style={{ position: "relative", height: 52, marginTop: i ? 6 : 10 }}>
            <span style={{ position: "absolute", left: 0, top: 12, fontFamily: "JetBrains Mono, monospace", fontWeight: 700, fontSize: 20, color: "#fff6e5" }}>{d}</span>
            <div style={{ position: "absolute", left: 96, top: 6, height: 40, width: bar(n, 52969313), background: color, borderRadius: 8 }} />
            <b style={{ position: "absolute", left: 96 + bar(n, 52969313) + 14, top: 8, fontWeight: 900, fontSize: 28, color: "#fff6e5", whiteSpace: "nowrap" }}>{txt}</b>
          </div>
        ))}
      </In>
      <In say="empujón" tilt={-3} className="tag amber" style={{ left: 360, top: 318, fontSize: 18 }}>Poca gente: el precio se mueve más</In>
    </Frame>
  );
};
