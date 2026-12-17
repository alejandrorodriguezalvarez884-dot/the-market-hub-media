// Hook: Nvidia +10.7 % and AMD +9.1 % today at 18:06 Madrid (Yahoo Finance), with no results of
// their own; Lutnick before the Senate Banking Committee (WJLA, Yahoo Finance). Readable without
// sound from frame 0: headline, logos, today's figures, Nvidia's closes.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Closes, Crossing, Day, DayTag, Frame, Ground, Head, Hi, Logo, Sign, Src, Tag, World, between, ease, es, glide, prog, yx, yz, NV, PEAK_I, LOW_I, NOW_I, GX, DAYS } from "./look/aduana";

export default () => {
  const t = useSeconds();
  const sen = useSay("Senado");
  const cam = between({ rx: 70, rz: -24, x: -900, y: 200, z: -1000, oy: 260 }, { rx: 66, rz: -34, x: -500, y: 220, z: -1100, oy: 260 }, glide(prog(t, 0, 12)));
  return (
    <Frame world={<World cam={cam}><Ground><Closes /><Crossing open={0.15 + 0.6 * ease(prog(t, sen, 2))} /></Ground>
      <Tag x={yx(NOW_I)} z={yz(NV[NOW_I]) + 24} tone="grn">+10,7 %<small>Nvidia hoy · 18:06</small></Tag></World>}>
      <Head kick="Jueves 17 de diciembre · chips"><h1>Los chips cotizan <Hi tone="amber">a Washington</Hi></h1></Head>
      <Card style={{ left: 72, top: 1100, width: 410 }} tone="up">
        <span className="lab"><Logo name="nvidia" h={44} /> &nbsp;Nvidia</span>
        <span className="num sm">+10,7 %</span>
        <small>136,49 $ · 18:06</small>
      </Card>
      <Card style={{ left: 510, top: 1100, width: 410 }} tone="up">
        <span className="lab"><Logo name="amd" h={44} /> &nbsp;AMD</span>
        <span className="num sm">+9,1 %</span>
        <small>495,95 $ · 18:06</small>
      </Card>
      <Src>Hora de España. Pilares: cierres de Nvidia desde el 1 de septiembre; el verde, hoy a las 18:06. Yahoo Finance; WJLA.</Src>
    </Frame>
  );
};
