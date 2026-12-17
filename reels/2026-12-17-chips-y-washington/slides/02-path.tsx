// Nvidia's highest close, 239.24 $ on 6 Oct; Tuesday 15 Dec, 119.22 $ (−50.2 %), the lowest close
// of the year read (Yahoo Finance, closes from 17 Dec 2025).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Closes, Crossing, Day, DayTag, Frame, Ground, Head, Hi, Logo, Sign, Src, Tag, World, between, ease, es, glide, prog, yx, yz, NV, PEAK_I, LOW_I, NOW_I, GX, DAYS } from "./look/aduana";

export default () => {
  const t = useSeconds();
  const oct = useSay("octubre"), mar = useSay("martes");
  const cam = between({ rx: 76, rz: -10, x: -1900, y: 0, z: -900, oy: 330 }, { rx: 72, rz: -20, x: -1500, y: 0, z: -950, oy: 330 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground><Closes upto={prog(t, 0, Math.max(1, mar)) * (NV.length - 1)} /><Crossing opacity={0.5} /></Ground>
      <Tag x={yx(PEAK_I)} z={yz(NV[PEAK_I]) + 24} tone="ice" opacity={ease(prog(t, oct - 0.1, 0.5))}>239,24 $<small>6 de octubre</small></Tag>
      <Tag x={yx(LOW_I)} z={yz(NV[LOW_I]) + 24} tone="red" opacity={ease(prog(t, mar - 0.1, 0.5))}>119,22 $<small>martes 15</small></Tag></World>}>
      <Head kick="De dónde viene"><h1>Del máximo, <Hi say="mitad" tone="down">la mitad</Hi></h1></Head>
      <Card say="mitad" tone="down" style={{ left: 72, top: 1110, width: 560 }}>
        <span className="lab">Nvidia, del 6 de octubre al martes</span>
        <span className="num sm">−50,2 %</span>
        <small>su cierre más bajo en un año</small>
      </Card>
      <Src>Cierres diarios de Nvidia desde el 1 de septiembre de 2026. Yahoo Finance.</Src>
    </Frame>
  );
};
