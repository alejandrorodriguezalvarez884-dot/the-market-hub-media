// What weighs most marks the cut: Nvidia 239,24 $ on 6 Oct, 134,78 $ at 18:06 Madrid today, −43,7 %; tech
// (XLK) −19,5 % since 6 Oct (Yahoo Finance). Two red towers fall in the infield beside the finish.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, DAYS, DayTag, Dust, Frame, GRN, AMB, RED, ICEC, VIO, Track, Head, Hi, Posts, Sign, Src, Tag, Tower, Logo, Num, World, between, clamp, dx, ease, glide, hp, idx, mix, prog, N, OCT6, TK, TX, YA, YB } from "./look/pista";

export default () => {
  const t = useSeconds();
  const nv = useSay("Nvidia"), tech = useSay("tecnología");
  const cam = between({ rx: 64, rz: -30, x: 1250, y: -60, z: -950, oy: 200 }, { rx: 62, rz: -20, x: 1550, y: -60, z: -850, oy: 180 }, glide(prog(t, 0, 6)));
  // Towers: the height from 6 Oct (100) down to today, each as its own price against 6 Oct.
  const fall = (at: number, to: number) => mix(100, to, ease(prog(t, at + 0.3, 1.4)));
  const nvH = fall(nv, 56.3), tkH = fall(tech, 80.5);
  const S = 5;
  return (
    <Frame world={<><World cam={cam}><Track><Posts from={OCT6} dim={1} />
      <Tower x={TX - 140} pct={nvH * S / TK} c={RED} glow="0 0 40px rgba(255,106,94,0.35)" />
      <Tower x={TX + 60} pct={tkH * S / TK} grow={prog(t, tech - 0.2, 0.5)} c={VIO} /></Track>
      <Tag x={TX - 75} y={-25} z={nvH * S + 24} tone="red" small>{t >= nv + 1.7 ? "−43,7 %" : "6 oct"}<small>Nvidia</small></Tag>
      <Tag x={TX + 125} y={-25} z={tkH * S + 24} tone="vio" small opacity={ease(prog(t, tech, 0.4))}>{t >= tech + 1.7 ? "−19,5 %" : "6 oct"}<small>tecnología</small></Tag></World><Dust n={30} /></>}>
      <Head kick="Lo que más pesa" tone="down"><h1>La IA <Hi say="cuarenta" tone="down">devolvió</Hi> el año</h1></Head>
      <Card say={nv} tone="down" style={{ left: 72, top: 1040, width: 520 }}>
        <span className="lab"><Logo name="nvidia" h={40} style={{ marginRight: 14 }} />Nvidia desde el 6 oct</span>
        <span className="num sm"><Num to={-43.7} decimals={1} say={nv} suffix=" %" /></span>
        <small>de 239,24 $ a 134,78 $</small>
      </Card>
      <Card say={tech} style={{ left: 620, top: 1040, width: 360 }}>
        <span className="lab">Tecnología</span>
        <span className="num sm">−19,5 %</span>
        <small>fondo XLK</small>
      </Card>
      <Src>Torres: el precio frente al del 6 de octubre (100). Nvidia y XLK, Yahoo Finance, 18:06 de España.</Src>
    </Frame>
  );
};
