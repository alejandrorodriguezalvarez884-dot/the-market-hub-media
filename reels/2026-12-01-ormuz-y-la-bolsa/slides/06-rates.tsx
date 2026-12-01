// Rates: US 10-year yield 4.34 % (30 Mar) and 5.06 % (1 Dec, 17:51 Madrid; Yahoo Finance, ^TNX); Fed meets
// 9 Dec, Kalshi gives 95 % to a quarter-point hike (24/7 Wall St., 1 Dec 2026).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Channel, Frame, Head, Hi, Num, Src, World, between, glide, prog } from "./look/estrecho";

export default () => {
  const t = useSeconds();
  const bond = useSay("bono"), march = useSay("marzo"), fed = useSay("Kalshi");
  const cam = between({ rx: 80, rz: -10, x: -300, y: 0, z: -900, oy: -20 }, { rx: 82, rz: -18, x: -200, y: 0, z: -980, oy: -20 }, glide(prog(t, 0, 14)));
  return (
    <Frame haze={0.9} world={<World cam={cam}><Channel /></World>}>
      <Head kick="Los tipos"><h1>Ahí sí <Hi say="tensión" tone="down">hay tensión</Hi></h1></Head>
      <Card say={bond} tone="down" style={{ left: 72, top: 960, width: 860 }}>
        <span className="lab">Bono a 10 años de EE. UU.</span>
        <div className="line"><span>30 de marzo</span><b>4,34 %</b></div>
        <div className="line"><span>Hoy, 17:51</span><b className="down">5,06 %</b></div>
      </Card>
      <Card say={fed} tone="ice" style={{ left: 72, top: 1195, width: 860 }}>
        <span className="lab">Subida de tipos el 9 de diciembre · Kalshi</span>
        <Num to={95} say={fed} suffix=" %" className="num sm" />
      </Card>
      <Src style={{ top: 1365 }}>Rentabilidad del bono: Yahoo Finance. Kalshi es un mercado de apuestas: 24/7 Wall St., 1 de diciembre.</Src>
    </Frame>
  );
};
