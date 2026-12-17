// Monday 14 Dec: per Reuters (via WJLA), Nvidia paused some shipments to China, including chips
// not restricted. Friday's close 127.53 $ to Tuesday's 119.22 $: −6.5 % (Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Closes, Crossing, Day, DayTag, Frame, Ground, Head, Hi, Logo, Sign, Src, Tag, World, between, ease, es, glide, prog, yx, yz, NV, PEAK_I, LOW_I, NOW_I, GX, DAYS } from "./look/aduana";

export default () => {
  const t = useSeconds();
  const cay = useSay("cayó");
  const cam = between({ rx: 66, rz: -38, x: 300, y: 250, z: -500, oy: 300 }, { rx: 64, rz: -26, x: 500, y: 200, z: -650, oy: 300 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground><Closes opacity={0.5} /><Crossing open={0} /><Day d={0} only={0} grow={prog(t, cay, 1.2)} /></Ground>
      <DayTag d={0} k={0} opacity={ease(prog(t, cay + 0.6, 0.5))} /></World>}>
      <Head kick="Lunes 14 · Reuters" tone="down"><h1>Nvidia <Hi tone="down">frena envíos</Hi> a China</h1></Head>
      <Card say="podía" style={{ left: 72, top: 1120, width: 860 }}>
        <span className="lab">Según Reuters</span>
        <span style={{ fontSize: 34 }}>Algunos envíos frenados, <b>también de chips que no están restringidos</b>.</span>
      </Card>
      <Src>Reuters, vía The National News Desk (15 de diciembre). Nvidia, del cierre del viernes 11 (127,53 $) al del martes 15 (119,22 $). Yahoo Finance.</Src>
    </Frame>
  );
};
