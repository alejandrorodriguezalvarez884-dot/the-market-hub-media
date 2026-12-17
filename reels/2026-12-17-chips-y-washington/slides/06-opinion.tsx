// The reel's opinion, said as one: this week the news from Washington and Beijing moved the chip
// stocks; none of them gave new figures (Micron reports after today's close).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Closes, Crossing, Day, DayTag, Frame, Ground, Head, Hi, Logo, Sign, Src, Tag, World, between, ease, es, glide, prog, yx, yz, NV, PEAK_I, LOW_I, NOW_I, GX, DAYS } from "./look/aduana";

export default () => {
  const t = useSeconds();
  const nada = useSay("Ninguna");
  const cam = between({ rx: 62, rz: -40, x: 300, y: 300, z: -1600, oy: 420 }, { rx: 58, rz: -24, x: 100, y: 250, z: -1900, oy: 420 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}><Ground><Closes /><Crossing open={1} roll={1} /><Day d={0} /><Day d={1} /><Day d={2} /></Ground></World>}>
      <Head kick="Nuestra opinión" tone="amber"><h1 className="mid">El precio lo pone <Hi say="Washington" tone="amber">Washington</Hi>, no lo que venden</h1></Head>
      <Card say={nada} tone="key" style={{ left: 72, top: 1130, width: 860 }}>
        <span className="serif" style={{ fontSize: 38, lineHeight: 1.2 }}>Esta semana <b>ninguna ha dado cifras nuevas</b>. Lo que ha cambiado son los titulares de Washington y de Pekín.</span>
      </Card>
      <Src>Lunes y martes, Nvidia −6,5 %; miércoles, AMD +9,3 %; hoy, Nvidia +10,7 %. Yahoo Finance.</Src>
    </Frame>
  );
};
