// The nod to the market: Wall Street shut today for Christmas; yesterday's short session (S&P 500 +0.71 %, Costco 1,051.81 $),
// and the special dividend already paid on 4 December.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, COST, Cake, Card, Floor, Frame, Head, Hi, Logo, Plate, Src, World, between, ease, glide, prog } from "./look/tarta";

export default () => {
  const t = useSeconds();
  const a = useSay("Ayer"), c = useSay("Costco");
  const cam = between({ rx: 60, rz: -30, x: 220, y: 40, z: -340, oy: 150 }, { rx: 64, rz: 0, x: 220, y: 40, z: -360, oy: 150 }, glide(prog(t, 0, 12)));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={60} />
      <Cake cut={7} out={1} dx={330} dy={170} />
      <Plate x={395} y={235} />
      <Bill x={395} y={235} z={180} ><span className="zt amb">Pagado el 4 dic.</span></Bill>
    </World>}>
      <Head kick="Hoy, 25 de diciembre"><h1>Wall Street, <Hi>cerrado</Hi> por Navidad</h1></Head>
      <Card say={a} style={{ left: 72, top: 1160, width: 420, padding: "14px 22px" }} tone="up">
        <span className="lab">S&P 500 · ayer, 24 dic.</span><span className="num sm">+0,71 %</span><small>7.430,93 puntos · sesión corta</small>
      </Card>
      <Card say={c} style={{ left: 512, top: 1160, width: 418, padding: "14px 22px" }}>
        <span className="lab"><Logo name="costco" h={30} style={{ padding: 3, marginRight: 8 }} />Costco · ayer</span><span className="num sm">{COST.last.toLocaleString("es-ES", { minimumFractionDigits: 2, useGrouping: "always" as never })} $</span><small>cierre del 24 de diciembre</small>
      </Card>
      <Src>NYSE, festivos de 2026. Cierres del 23 y 24 de diciembre: Yahoo Finance. Pago del dividendo: investingLive.</Src>
    </Frame>
  );
};
