// Hook: November's payrolls, -6,000 (BLS, 4 Dec 2026), and the unemployment rate, 4.1 % -> 4.0 %; the twelve monthly
// changes standing from frame 0 (FRED, PAYEMS). Today's market at 18:06 in Spain (Market Hub overview, Yahoo Finance).
import React from "react";
import { useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, Months, Src, World, between, glide, prog } from "./look/barrio";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 64, rz: -12, x: 120, y: 0, z: -1150, oy: 0 }, { rx: 60, rz: -22, x: 240, y: 0, z: -1050, oy: 0 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Ground /><Months grow={0.4 + prog(t, 0, 1.2)} hi={["Nov"]} /></World>}>
      <Head kick="Aprende · el empleo"><h1>Menos empleo, <Hi say="paro">menos paro</Hi></h1></Head>
      <Card tone="down" style={{ left: 72, top: 1080, width: 420, padding: "16px 22px" }}>
        <span className="lab">Empleos · noviembre</span><span className="num mid">−6.000</span>
      </Card>
      <Card say="paro" tone="amber" style={{ left: 512, top: 1080, width: 418, padding: "16px 22px" }}>
        <span className="lab">Tasa de paro</span><span className="num sm" style={{ marginTop: 14 }}>4,1 → 4,0 %</span>
      </Card>
      <Src>EE. UU., nóminas no agrícolas: cambio de cada mes, dic. 2025 a nov. 2026 (FRED, datos del BLS, 4 dic.). Hoy a las 18:06 h: S&P 500 −0,97 %, Nasdaq 100 −1,89 % (Market Hub).</Src>
    </Frame>
  );
};
