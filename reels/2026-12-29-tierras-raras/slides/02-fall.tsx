// The fall: USA Rare Earth from 30.70 $ (2 Jun, its highest close of the year) to 4.46 $ (16 Dec),
// −85.5 %; MP Materials from 72.65 $ (6 May) to 32.52 $, −55.2 % (Yahoo Finance, computed here).
// The camera travels along the ridge from the summit to the bottom.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Block, BX, Card, DAYS, DayTag, Dust, Frame, GRN, ICEC, Ground, Head, Hi, Ridges, Sign, Src, Tag, World, between, clamp, dx, ease, glide, hm, hu, idx, mix, prog, BK, N, REB, YM, YU } from "./look/cantera";

export default () => {
  const t = useSeconds();
  const mp = useSay("MP");
  const peak = idx("2026-06-02");
  const cam = between({ rx: 70, rz: -26, x: dx(peak) - 100, y: 0, z: -700, oy: 250 }, { rx: 66, rz: -34, x: dx(REB) - 450, y: 0, z: -860, oy: 250 }, glide(prog(t, 0.4, 4.5)));
  return (
    <Frame world={<><World cam={cam}><Ground><Ridges hot={N} /></Ground>
      <DayTag date="2026-06-02" tone="amb" small>30,70 $<small>2 jun</small></DayTag>
      <DayTag date="2026-12-16" tone="red" small opacity={ease(prog(t, 2.2, 0.5))}>4,46 $<small>16 dic</small></DayTag>
      <DayTag date="2026-05-06" on="m" tone="vio" small opacity={ease(prog(t, mp, 0.5))}>72,65 $<small>6 may</small></DayTag></World><Dust /></>}>
      <Head kick="Antes, la caída" tone="down"><h1>Seis meses <Hi say="ochenta" tone="down">cuesta abajo</Hi></h1></Head>
      <Card say="ochenta" tone="down" style={{ left: 72, top: 1080, width: 450 }}>
        <span className="lab">USA Rare Earth</span>
        <span className="num sm">−85,5 %</span>
        <small>del 2 de junio al 16 de diciembre</small>
      </Card>
      <Card say={mp} tone="violet" style={{ left: 550, top: 1080, width: 430, borderColor: "rgba(154,108,255,0.7)" }}>
        <span className="lab">MP Materials</span>
        <span className="num sm">−55,2 %</span>
        <small>del 6 de mayo al 16 de diciembre</small>
      </Card>
      <div className="legend" style={{ position: "absolute", left: 72, top: 1300 }}><span><i style={{ background: "#e8893a" }} />USA Rare Earth</span><span><i style={{ background: "#9a6cff" }} />MP Materials</span></div>
      <Src>Cierres diarios de Yahoo Finance; cálculo de Market Hub.</Src>
    </Frame>
  );
};
