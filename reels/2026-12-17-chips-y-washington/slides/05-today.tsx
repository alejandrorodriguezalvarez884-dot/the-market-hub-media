// Today, 17 Dec, at 18:06 Madrid: Lutnick before the Senate Banking Committee (Yahoo Finance live);
// SMH +6.9 %, +12.9 % since Tuesday's close; Nvidia +10.7 %, AMD +9.1 %, Micron +5.1 % (Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Closes, Crossing, Day, DayTag, Frame, Ground, Head, Hi, Logo, Sign, Src, Tag, World, between, ease, es, glide, prog, yx, yz, NV, PEAK_I, LOW_I, NOW_I, GX, DAYS } from "./look/aduana";

export default () => {
  const t = useSeconds();
  const hoy = useSay("fondo"), dos = useSay("dos");
  const cam = between({ rx: 66, rz: -12, x: 1600, y: 150, z: -900, oy: 300 }, { rx: 62, rz: -6, x: 1800, y: 100, z: -900, oy: 300 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Ground><Closes opacity={0.4} /><Crossing open={1} roll={1} /><Day d={0} /><Day d={1} /><Day d={2} grow={prog(t, hoy - 0.4, 1.2)} /></Ground>
      {[0, 1, 2, 3].map((k) => <DayTag key={k} d={2} k={k} opacity={ease(prog(t, hoy + 0.6 + k * 0.15, 0.5))} />)}</World>}>
      <Head kick="Hoy · Lutnick ante el Senado" tone="up"><h1>Los chips, <Hi say="dos" tone="up">+12,9 % en dos días</Hi></h1></Head>
      <Card say={dos} tone="up" style={{ left: 72, top: 1120, width: 620 }}>
        <span className="lab">Fondo de chips SMH · desde el martes</span>
        <span className="num sm">+12,9 %</span>
        <small>hoy, +6,9 % a las 18:06</small>
      </Card>
      <Src>Hora de España. SMH: fondo VanEck Semiconductor. Barras: cambio en el día. Yahoo Finance.</Src>
    </Frame>
  );
};
