// The reel's opinion, said as one: the index calendar, more than the company, wrote Anthropic's first
// month; index funds buy at the close of the day of entry whatever the price (Newsquawk).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Banner, Card, Frame, Ground, Head, Hi, Logo, Pillars, Rail, Sign, Src, Stacks, Tag, Tiles, World, between, clamp, cx, cz, ease, glide, prog, DAYS, MSCI_I, NDX_I, MON_I, NOW_I } from "./look/calendario";

export default () => {
  const t = useSeconds();
  const fondos = useSay("fondos"), paso = useSay("pasó");
  const cam = between({ rx: 62, rz: -36, x: 300, y: 60, z: -1500, oy: 420 }, { rx: 58, rz: -22, x: 200, y: 60, z: -1800, oy: 420 }, glide(prog(t, 0, 13)));
  return (
    <Frame world={<World cam={cam}><Ground><Tiles lit={1} /><Pillars /><Rail opacity={0.6} /></Ground>
      <Banner i={MSCI_I}>MSCI</Banner><Banner i={NDX_I}>Nasdaq 100</Banner></World>}>
      <Head kick="Nuestra opinión" tone="amber"><h1 className="mid">Lo ha escrito el <Hi say="calendario" tone="amber">calendario</Hi>, más que la empresa</h1></Head>
      <Card say={fondos} tone="key" style={{ left: 72, top: 1100, width: 860 }}>
        <span className="serif" style={{ fontSize: 38, lineHeight: 1.2 }}>Un fondo que copia un índice <b>compra el día que le toca, al precio que haya</b>.</span>
      </Card>
      <Card say={paso} tone="down" style={{ left: 72, top: 1290, width: 560, padding: "14px 24px" }}>
        <span className="lab" style={{ margin: 0 }}>Desde el viernes: −11,6 %</span>
      </Card>
      <Src style={{ top: 1400 }}>Cómo compran los fondos indexados: Newsquawk. Precios: Yahoo Finance.</Src>
    </Frame>
  );
};
