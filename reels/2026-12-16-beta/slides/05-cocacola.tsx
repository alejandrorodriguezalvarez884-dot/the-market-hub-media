// Coca-Cola's beta against the S&P 500, same year of closes (Yahoo Finance; computed here): −0.20. On 5 November the S&P
// 500 fell 4.36 % and Coca-Cola 0.07 %, drawn at 22 px per 1 %.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Harbour, Head, Hi, Logo, Num, Src, Tag, World, between, ease, glide, prog } from "./look/ola";

export default () => {
  const t = useSeconds();
  const fall = useSay("cayó");
  const cam = between({ rx: 60, rz: -12, x: 0, y: -60, z: -900, oy: 60 }, { rx: 56, rz: 12, x: 0, y: -60, z: -800, oy: 60 }, glide(prog(t, 0, 12)));
  const a = ease(prog(t, fall, 1.4));
  return (
    <Frame world={<World cam={cam}><Harbour sea={-4.36 * a} gauge={[-16, 4]} boats={[
      { move: -4.36 * a, hull: "ink", label: <Tag name="S&P 500" v={a > 0.05 ? "−4,36 %" : ""} vt="r" /> },
      { move: 0, hull: "green", show: 0 },
      { move: -0.07 * a, hull: "red", label: <Tag name="Coca-Cola" tone="red" v={a > 0.05 ? "−0,07 %" : ""} /> },
    ]} /></World>}>
      <Head kick="Coca-Cola, un año"><h1 className="mid"><Logo name="cocacola" h={64} style={{ marginRight: 14 }} />Beta de <Hi say="menos">−0,20</Hi></h1></Head>
      <Card say="menos" tone="amber" style={{ left: 72, top: 1170, width: 420, padding: "14px 22px" }}>
        <span className="lab">Beta, un año</span><Num to={-0.2} decimals={2} say="menos" className="num sm" /><small>casi no siguió al mercado</small>
      </Card>
      <Card say={fall} style={{ left: 512, top: 1170, width: 418, padding: "14px 22px" }}>
        <span className="lab">5 de noviembre</span><b style={{ fontSize: 30, display: "block", lineHeight: 1.2 }}>S&P 500 <span style={{ color: "#d6402f" }}>−4,4 %</span><br />Coca-Cola <span style={{ color: "#3d382f" }}>−0,07 %</span></b>
      </Card>
      <Src>Con 250 cierres diarios, 16 dic. 2025 a 15 dic. 2026. Yahoo Finance; cálculo de Market Hub.</Src>
    </Frame>
  );
};
