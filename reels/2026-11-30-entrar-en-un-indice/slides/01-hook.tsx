// Hook: Anthropic at 100.90 $ at 18:07 in Spain, +9.8 % on Friday's close of 91.88 $ (Yahoo Finance); it enters the
// large-cap segment of the MSCI Global Standard Indexes as of tonight's close (MSCI, via Stocktwits and Newsquawk).
// From frame 0: its blocks since the IPO, today's lit, and the IPO price as a level.
import React from "react";
import { useSeconds } from "@mh/kit";
import { ANT, Card, Closes, Frame, Ground, Head, Hi, Level, Logo, Src, World, between, glide, prog } from "./look/foto";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 62, rz: -30, x: -20, y: 0, z: -780, oy: 60 }, { rx: 60, rz: -40, x: 60, y: 0, z: -720, oy: 60 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Ground /><Closes s={ANT} hi={[6]} dim={0.6} labels /><Level s={ANT} p={83} tone="amber" /></World>}>
      <Head kick="Aprende · los índices"><h1>Anthropic entra hoy en un <Hi>índice</Hi></h1></Head>
      <Card tone="up" style={{ left: 72, top: 1120, width: 420, padding: "16px 24px" }}>
        <span className="lab"><Logo name="anthropic" h={40} style={{ marginRight: 12 }} />Hoy, 18:07 h</span>
        <span className="num sm">+9,8 %</span><small>100,90 $; el viernes cerró a 91,88 $</small>
      </Card>
      <Card tone="key" style={{ left: 512, top: 1120, width: 418, padding: "16px 24px" }}>
        <span className="lab">MSCI Global Standard</span><span style={{ display: "block", fontSize: 32 }}>Entra <b className="y">al cierre de hoy</b>, en las grandes empresas</span>
      </Card>
      <Src>Anthropic (ANT), un bloque por sesión desde su salida a bolsa; la altura empieza en 70 $; la raya, 83 $. Yahoo Finance, 30 nov., 18:07 h de España. MSCI, vía Stocktwits.</Src>
    </Frame>
  );
};
