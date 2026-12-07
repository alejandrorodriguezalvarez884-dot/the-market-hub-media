// Meta, a real one: from 382.18 $ (7 Sep 2021) to 88.91 $ (3 Nov 2022), -76.7 %; back took +329.9 %, and its first
// close above the peak was 383.45 $ on 19 Jan 2024 (Yahoo Finance, weekly closes plus those three days).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, Logo, Ridge, Src, World, between, glide, prog } from "./look/pozo";
import { META_WEEKLY } from "./look/pozo-data";

export default () => {
  const t = useSeconds();
  const cayo = useSay("cayó"), cuadr = useSay("cuadruplicarse"), enero = useSay("enero");
  const pk = META_WEEKLY.findIndex(([d]) => d === "2021-09-07");
  const lo = META_WEEKLY.findIndex(([d]) => d === "2022-11-03");
  const rec = META_WEEKLY.findIndex(([d]) => d === "2024-01-19");
  const grow = prog(t, 0.1, 2) * 0.62 + prog(t, cuadr - 0.5, enero - cuadr + 0.8) * 0.38;
  const cam = between({ rx: 64, rz: -4, x: -60, y: 0, z: -1850, oy: -50 }, { rx: 60, rz: -12, x: 80, y: 0, z: -1700, oy: -50 }, glide(prog(t, 0, 12)));
  return (
    <Frame world={<World cam={cam}><Ground /><Ridge s={META_WEEKLY} step={11} k={1.25} grow={grow} glass={prog(t, cayo, 0.8)} fill={rec} peak={pk}
      marks={[{ i: pk, text: "Sep 2021 · 382 $", tone: "amb" }, { i: lo, text: "Nov 2022 · 89 $", tone: "red", at: prog(t, cayo, 0.4), lift: 150 }, { i: rec, text: "Ene 2024", tone: "", at: prog(t, enero, 0.4) }]} /></World>}>
      <Head kick="Un caso real"><h1 className="mid"><Logo name="meta" h={64} style={{ marginRight: 14 }} />Meta, <Hi say="enero">28 meses</Hi> para volver</h1></Head>
      <Card say="cayó" tone="down" style={{ left: 72, top: 1110, width: 420, padding: "16px 22px" }}>
        <span className="lab">Su drawdown</span><span className="num mid">−76,7 %</span>
      </Card>
      <Card say="cuadruplicarse" tone="up" style={{ left: 512, top: 1110, width: 418, padding: "16px 22px" }}>
        <span className="lab">Para volver</span><span className="num mid">+329,9 %</span>
      </Card>
      <Src>Meta, cierres semanales de ago. de 2021 a ene. de 2024, con su máximo, su mínimo y su primer cierre de nuevo arriba (Yahoo Finance).</Src>
    </Frame>
  );
};
