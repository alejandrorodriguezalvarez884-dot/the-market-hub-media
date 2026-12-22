// Hook: Anthropic −7.7 % today at 18:06 Madrid (137.04 $ from 148.50 $) and −11.6 % since Friday's
// 155.07 $, its first two sessions in the Nasdaq 100 (Yahoo Finance; BNN Bloomberg). Readable without
// sound from frame 0: headline, logo, today's figure, the closes since its first day.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Banner, Card, Frame, Ground, Head, Hi, Logo, Pillars, Rail, Sign, Src, Stacks, Tag, Tiles, World, between, clamp, cx, cz, ease, glide, prog, DAYS, MSCI_I, NDX_I, MON_I, NOW_I } from "./look/calendario";

export default () => {
  const t = useSeconds();
  const doce = useSay("doce");
  const cam = between({ rx: 70, rz: -22, x: 700, y: 80, z: -700, oy: 300 }, { rx: 66, rz: -32, x: 500, y: 80, z: -900, oy: 300 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground><Tiles lit={0.4} /><Pillars /></Ground>
      <Tag x={cx(NOW_I)} z={cz(DAYS[NOW_I][1]) + 24} tone="red">−7,7 %<small>hoy · 18:06</small></Tag>
      <Tag x={cx(NDX_I)} z={cz(DAYS[NDX_I][1]) + 24} tone="amb" opacity={ease(prog(t, doce - 0.3, 0.5))}>155,07 $<small>viernes 18</small></Tag></World>}>
      <Head kick="Martes 22 de diciembre · Anthropic"><h1>Cotiza al calendario <Hi tone="amber">de los índices</Hi></h1></Head>
      <Card style={{ left: 72, top: 1100, width: 440 }} tone="down">
        <span className="lab"><Logo name="anthropic" h={44} /> &nbsp;Anthropic hoy</span>
        <span className="num sm">−7,7 %</span>
        <small>137,04 $ · 18:06</small>
      </Card>
      <Card say={doce} style={{ left: 540, top: 1100, width: 440 }} tone="down">
        <span className="lab">Desde el viernes</span>
        <span className="num sm">−11,6 %</span>
        <small>2 sesiones en el Nasdaq 100</small>
      </Card>
      <Src>Hora de España. Pilares: cierres de Anthropic desde el 19 de noviembre; el rojo, hoy a las 18:06. Yahoo Finance.</Src>
    </Frame>
  );
};
