// IPO at 83 $ (BNN Bloomberg); Friday 18 Dec close 155.07 $, +86.8 % (Yahoo Finance; BNN: 87 %).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Banner, Card, Frame, Ground, Head, Hi, Logo, Pillars, Rail, Sign, Src, Stacks, Tag, Tiles, World, between, clamp, cx, cz, ease, glide, prog, DAYS, MSCI_I, NDX_I, MON_I, NOW_I } from "./look/calendario";

export default () => {
  const t = useSeconds();
  const ipo = useSay("ochenta"), fri = useSay("viernes");
  const cam = between({ rx: 74, rz: -8, x: -700, y: 60, z: -600, oy: 320 }, { rx: 70, rz: -18, x: -100, y: 60, z: -800, oy: 320 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground><Tiles lit={0.3} /><Pillars upto={prog(t, 0.3, Math.max(1, fri + 0.5)) * (NDX_I + 1)} /><Rail opacity={ease(prog(t, ipo - 0.2, 0.6))} /></Ground>
      <Tag x={cx(NDX_I)} z={cz(DAYS[NDX_I][1]) + 24} tone="amb" opacity={ease(prog(t, fri, 0.5))}>155,07 $<small>viernes 18</small></Tag></World>}>
      <Head kick="De dónde viene"><h1>Un mes en bolsa, <Hi say="ochenta y siete" tone="up">+87 %</Hi></h1></Head>
      <Card say="ochenta y siete" tone="up" style={{ left: 72, top: 1110, width: 600 }}>
        <span className="lab">De la salida al cierre del viernes</span>
        <span className="num sm">83 $ → 155,07 $</span>
        <small>+86,8 %</small>
      </Card>
      <Src>Salida a bolsa a 83 $ (BNN Bloomberg). Cierres diarios de Anthropic. Yahoo Finance.</Src>
    </Frame>
  );
};
