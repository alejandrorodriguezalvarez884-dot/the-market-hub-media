// Anthropic: IPO on 19 Nov 2026 at 83 $ (closed its first day at 97.17 $); MSCI adds it to the large-cap segment of its
// Global Standard Indexes as of the close of 30 Nov; FTSE Russell, to its Global Equity Index Series on 21 Dec
// (Stocktwits and Newsquawk, 19 Nov 2026). Blocks: Yahoo Finance daily closes.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { ANT, Card, Closes, Frame, Ground, Head, Hi, Level, Logo, Src, World, between, ease, glide, prog } from "./look/foto";

export default () => {
  const t = useSeconds();
  const salio = useSay("salio");
  const cam = between({ rx: 58, rz: -22, x: -140, y: 0, z: -760, oy: 80 }, { rx: 62, rz: -36, x: 60, y: 0, z: -760, oy: 80 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground /><Closes s={ANT} grow={prog(t, 0, 2)} hi={[0]} dim={0.55} labels /><Level s={ANT} p={83} tone="amber" opacity={ease(prog(t, salio, 0.8))} /></World>}>
      <Head kick="Anthropic · noviembre"><h1 className="mid"><Logo name="anthropic" h={70} style={{ marginRight: 16 }} />Salió a <Hi say="ochenta">83 $</Hi></h1></Head>
      <Card say="diecinueve" style={{ left: 72, top: 1120, width: 280, padding: "14px 20px" }}>
        <span className="lab">Salida a bolsa</span><span className="num sm" style={{ fontSize: 50 }}>19 nov.</span><small>1.er cierre: 97,17 $</small>
      </Card>
      <Card say="MSCI" tone="amber" style={{ left: 372, top: 1120, width: 290, padding: "14px 20px" }}>
        <span className="lab">MSCI</span><span className="num sm" style={{ fontSize: 50 }}>30 nov.</span><small>al cierre, grandes empresas</small>
      </Card>
      <Card say="FTSE" style={{ left: 682, top: 1120, width: 248, padding: "14px 20px" }}>
        <span className="lab">FTSE</span><span className="num sm" style={{ fontSize: 50 }}>21 dic.</span><small>Global Equity</small>
      </Card>
      <Src>Anthropic (ANT), un bloque por sesión; la altura empieza en 70 $; la raya, 83 $. Yahoo Finance. Fechas: MSCI y FTSE Russell, vía Stocktwits, 19 nov. 2026.</Src>
    </Frame>
  );
};
