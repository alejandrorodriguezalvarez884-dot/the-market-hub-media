// Hook, from frame 0: today's moves at 18:06 in Spain (Yahoo Finance), drawn as three boats on the market's sea at 60 px
// per 1 %: the S&P 500 +0.66 %, Nvidia +0.50 %, Coca-Cola +0.01 %.
import React from "react";
import { useSeconds } from "@mh/kit";
import { Card, Frame, Harbour, Head, Hi, Logo, Src, Tag, World, between, ease, glide, prog } from "./look/ola";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 58, rz: -14, x: 0, y: -40, z: -800, oy: 230 }, { rx: 62, rz: 10, x: 0, y: -40, z: -700, oy: 230 }, glide(prog(t, 0, 10)));
  const g = 0.35 + 0.65 * ease(prog(t, 0, 1.4));
  return (
    <Frame world={<World cam={cam}><Harbour px={60} step={0.5} gauge={[-2, 2.5]} sea={0.66 * g} boats={[
      { move: 0.66 * g, hull: "ink", label: <Tag name="S&P 500" v="+0,66 %" vt="g" /> },
      { move: 0.50 * g, hull: "green", label: <Tag name="Nvidia" tone="green" v="+0,50 %" vt="g" /> },
      { move: 0.01 * g, hull: "red", label: <Tag name="Coca-Cola" tone="red" v="+0,01 %" /> },
    ]} /></World>}>
      <Head kick="Aprende · la beta"><h1>Cada acción sube <Hi>a su manera</Hi></h1></Head>
      <Card tone="key" style={{ left: 72, top: 1180, width: 858, padding: "14px 22px", display: "flex", alignItems: "center", gap: 18 }}>
        <Logo name="nvidia" h={56} /><Logo name="cocacola" h={56} />
        <b style={{ fontSize: 34 }}>Hoy, 18:06 h: <span className="y">la misma ola</span>, tres alturas</b>
      </Card>
      <Src>Cada marca del poste, 0,5 %. Yahoo Finance, 16 dic., 18:06 h de España.</Src>
    </Frame>
  );
};
