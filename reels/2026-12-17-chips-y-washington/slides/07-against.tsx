// What would change our mind: demand. Per Yahoo Finance (via Unusual Whales), Anthropic is in
// talks to buy about 17,000 M$ of Nvidia chips, unconfirmed; Micron reports after today's close.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Closes, Crossing, Day, DayTag, Frame, Ground, Head, Hi, Logo, Sign, Src, Tag, World, between, ease, es, glide, prog, yx, yz, NV, PEAK_I, LOW_I, NOW_I, GX, DAYS } from "./look/aduana";

export default () => {
  const t = useSeconds();
  const micron = useSay("Micron");
  const cam = between({ rx: 70, rz: -16, x: -900, y: 100, z: -1000, oy: 330 }, { rx: 66, rz: -28, x: -700, y: 120, z: -1100, oy: 330 }, glide(prog(t, 0, 13)));
  return (
    <Frame world={<World cam={cam}><Ground><Closes /><Crossing open={1} roll={1} opacity={0.7} /><Day d={2} opacity={0.6} /></Ground></World>}>
      <Head kick="Lo que nos haría cambiar de idea" tone="up"><h1>Que manden <Hi say="ventas" tone="up">las ventas</Hi></h1></Head>
      <Card say="Anthropic" style={{ left: 72, top: 1000, width: 860 }}>
        <span className="lab"><Logo name="anthropic" h={36} /> &nbsp;Sin confirmar · según Yahoo Finance</span>
        <span style={{ fontSize: 34 }}>Anthropic negocia comprar a Nvidia <b>unos 17.000 millones de dólares</b> en chips.</span>
      </Card>
      <Card say={micron} tone="ice" style={{ left: 72, top: 1225, width: 860, padding: "16px 24px" }}>
        <span style={{ fontSize: 30 }}><Logo name="micron" h={34} /> &nbsp;<b>Micron presenta cuentas esta noche</b>, tras el cierre.</span>
      </Card>
    </Frame>
  );
};
