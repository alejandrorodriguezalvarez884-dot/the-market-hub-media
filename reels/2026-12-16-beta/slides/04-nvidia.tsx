// Nvidia's beta against the S&P 500 from a year of daily closes (Yahoo Finance, 16 Dec 2025 to 15 Dec 2026; computed
// here): 2.47. On 20 November the S&P 500 fell 3.70 % and Nvidia 14.01 %, drawn at 22 px per 1 %.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Harbour, Head, Hi, Logo, Num, Src, Tag, World, between, ease, glide, prog } from "./look/ola";

export default () => {
  const t = useSeconds();
  const fall = useSay("cayó"), nv = useSay("catorce.");
  const cam = between({ rx: 54, rz: 10, x: 0, y: -60, z: -900, oy: 60 }, { rx: 60, rz: -12, x: 0, y: -60, z: -800, oy: 60 }, glide(prog(t, 0, 11)));
  const a = ease(prog(t, fall, 1.4)), b = ease(prog(t, nv - 0.6, 1.6));
  return (
    <Frame world={<World cam={cam}><Harbour sea={-3.70 * a} gauge={[-16, 4]} boats={[
      { move: -3.70 * a, hull: "ink", label: <Tag name="S&P 500" v={a > 0.05 ? "−3,70 %" : ""} vt="r" /> },
      { move: -3.70 * a + (-14.01 + 3.70) * b, hull: "green", label: <Tag name="Nvidia" tone="green" v={b > 0.05 ? "−14,01 %" : ""} vt="r" /> },
      { move: 0, hull: "red", show: 0 },
    ]} /></World>}>
      <Head kick="Nvidia, un año"><h1 className="mid"><Logo name="nvidia" h={64} style={{ marginRight: 14 }} />Beta de <Hi say="dos">2,47</Hi></h1></Head>
      <Card say="dos" tone="amber" style={{ left: 72, top: 1170, width: 420, padding: "14px 22px" }}>
        <span className="lab">Beta, un año</span><Num to={2.47} decimals={2} say="dos" className="num sm" /><small>frente al S&P 500</small>
      </Card>
      <Card say={fall} style={{ left: 512, top: 1170, width: 418, padding: "14px 22px" }}>
        <span className="lab">20 de noviembre</span><b style={{ fontSize: 30, display: "block", lineHeight: 1.2 }}>S&P 500 <span style={{ color: "#d6402f" }}>−3,7 %</span><br />Nvidia <span style={{ color: "#d6402f" }}>−14,0 %</span></b>
      </Card>
      <Src>Con 250 cierres diarios, 16 dic. 2025 a 15 dic. 2026. Yahoo Finance; cálculo de Market Hub.</Src>
    </Frame>
  );
};
