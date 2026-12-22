// Its two biggest daily rises: 30 Nov, the day it entered MSCI's indexes at the close (Newsquawk),
// +15.9 % (91.88 → 106.45 $); Friday 18 Dec, its last session before entering the Nasdaq 100 on the 21st
// (Financial Advisor), +12.8 % (137.50 → 155.07 $), much of it in the last 10 to 15 minutes (Sosnick,
// BNN Bloomberg). Yahoo Finance.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Banner, Card, Frame, Ground, Head, Hi, Logo, Pillars, Rail, Sign, Src, Stacks, Tag, Tiles, World, between, clamp, cx, cz, ease, glide, prog, DAYS, MSCI_I, NDX_I, MON_I, NOW_I } from "./look/calendario";

export default () => {
  const t = useSeconds();
  const msci = useSay("MSCI"), fri = useSay("viernes");
  const cam = between({ rx: 70, rz: -14, x: -500, y: 60, z: -900, oy: 330 }, { rx: 66, rz: -22, x: 100, y: 60, z: -1350, oy: 330 }, glide(prog(t, msci, Math.max(1, fri + 2 - msci))));
  const lit = ease(prog(t, msci - 0.3, 0.8));
  return (
    <Frame world={<World cam={cam}><Ground><Tiles lit={lit} /><Pillars dim={lit} /><Rail opacity={0.5} /></Ground>
      <Banner i={MSCI_I} opacity={ease(prog(t, msci - 0.2, 0.5))}>+15,9 %<small>entra en MSCI</small></Banner>
      <Banner i={NDX_I} opacity={ease(prog(t, fri - 0.1, 0.5))}>+12,8 %<small>víspera Nasdaq 100</small></Banner></World>}>
      <Head kick="Sus dos mayores subidas"><h1>Los días <Hi say="MSCI" tone="amber">de los índices</Hi></h1></Head>
      <Card say={msci} tone="amber" style={{ left: 72, top: 1090, width: 440 }}>
        <span className="lab">30 nov · entra en MSCI</span>
        <span className="num sm">+15,9 %</span>
        <small>al cierre de ese día</small>
      </Card>
      <Card say={fri} tone="amber" style={{ left: 540, top: 1090, width: 440 }}>
        <span className="lab">18 dic · víspera Nasdaq 100</span>
        <span className="num sm">+12,8 %</span>
        <small>mucho, en los últimos 15 min</small>
      </Card>
      <Src>Cierres de Yahoo Finance. Fechas: Newsquawk (MSCI) y Financial Advisor (Nasdaq 100). Los minutos: Steve Sosnick, Interactive Brokers, en BNN Bloomberg.</Src>
    </Frame>
  );
};
