// The drawdown named: the fall from the highest price to the lowest. Nvidia's weekly closes since October 2025, with the
// glass wall at the height of its peak (239.24 $, 6 Oct 2026) over every week after it (Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, Ridge, Src, World, between, glide, prog } from "./look/pozo";
import { NVDA_WEEKLY } from "./look/pozo-data";

export default () => {
  const t = useSeconds();
  const alto = useSay("alto"), bajo = useSay("bajo");
  const n = NVDA_WEEKLY.length;
  const pk = NVDA_WEEKLY.findIndex(([d]) => d === "2026-10-06");
  const cam = between({ rx: 60, rz: 12, x: -160, y: 0, z: -1700, oy: -60 }, { rx: 64, rz: 4, x: 120, y: 0, z: -1450, oy: -60 }, glide(prog(t, 0.2, 9)));
  return (
    <Frame world={<World cam={cam}><Ground /><Ridge s={NVDA_WEEKLY} step={20} k={2} grow={prog(t, 0, 2.2)} glass={prog(t, bajo - 0.3, 0.8)}
      marks={[{ i: pk, text: "Máximo", tone: "amb", at: prog(t, alto - 0.2, 0.4) }, { i: n - 1, text: "Hoy", tone: "red", at: prog(t, bajo - 0.2, 0.4) }]} /></World>}>
      <Head kick="El concepto"><h1>El <Hi say="drawdown">drawdown</Hi></h1></Head>
      <Card say="alto" tone="key" style={{ left: 72, top: 1110, width: 858, padding: "18px 26px" }}>
        <span className="lab">Qué mide</span><b style={{ fontSize: 40, lineHeight: 1.15 }}>La caída desde el <span className="y">máximo</span> hasta el punto más bajo</b>
      </Card>
      <Src>Nvidia, un cierre por semana desde oct. de 2025, y el de su máximo (Yahoo Finance). El cristal: lo que falta para volver.</Src>
    </Frame>
  );
};
