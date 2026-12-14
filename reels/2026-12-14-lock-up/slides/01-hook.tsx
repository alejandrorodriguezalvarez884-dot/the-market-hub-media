// Hook, from frame 0: Anthropic's dam with tomorrow's gate lighting up and its 303 million shares (3.03 cubes of 100 M)
// sliding into the channel (FinanceFeeds, 13 Dec); today's move, +4.1 % at 126.67 $ at 18:07 in Spain (Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { AntWorld, ANT, Card, Frame, Head, Hi, Logo, Num, Src, World, between, glide, prog } from "./look/presa";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 56, rz: -16, x: 0, y: -120, z: -1050, oy: -50 }, { rx: 60, rz: 8, x: 0, y: -60, z: -950, oy: -50 }, glide(prog(t, 0, 9)));
  const go = glide(prog(t, 0.3, 2.4));
  return (
    <Frame world={<World cam={cam}><AntWorld rel={ANT.tranches[0] * go} open={[go]} /></World>}>
      <Head kick="Aprende · el lock-up"><h1><Logo name="anthropic" h={70} style={{ marginRight: 16 }} />Anthropic abre <Hi>su presa</Hi></h1></Head>
      <Card tone="amber" style={{ left: 72, top: 1150, width: 470, padding: "16px 22px" }}>
        <span className="lab">Mañana, 15 dic.</span><span className="num sm">303 M</span><small>acciones que podrán venderse</small>
      </Card>
      <Card say="sube" tone="up" style={{ left: 562, top: 1150, width: 368, padding: "16px 22px" }}>
        <span className="lab">Hoy, 18:07 h</span><Num to={4.1} decimals={1} prefix="+" suffix=" %" say="sube" className="num sm" /><small>126,67 $</small>
      </Card>
      <Src>Cada cubo, 100 millones de acciones. FinanceFeeds (13 dic.) y Yahoo Finance.</Src>
    </Frame>
  );
};
