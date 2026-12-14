// Anthropic's figures (FinanceFeeds, 13 Dec, from the prospectus and S&P Global via StockAnalysis): 13,680 M shares,
// 1,220 M trading freely, 303 M on 15 Dec (+25 %), and three more gates to 2 Feb (303, 353 and 353 M).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { AntWorld, ANT, Card, Frame, Head, Hi, Src, World, between, glide, prog } from "./look/presa";

export default () => {
  const t = useSeconds();
  const man = useSay("Mañana,"), tres = useSay("compuertas");
  const cam = between({ rx: 52, rz: 10, x: 0, y: -160, z: -1350, oy: -50 }, { rx: 58, rz: -12, x: 0, y: -60, z: -1100, oy: -50 }, glide(prog(t, 0, 11)));
  const go = glide(prog(t, man, 2));
  const later = [0, glide(prog(t, tres, 0.6)), glide(prog(t, tres + 0.3, 0.6)), glide(prog(t, tres + 0.6, 0.6))];
  return (
    <Frame world={<World cam={cam}><AntWorld rel={ANT.tranches[0] * go} open={[go, ...later.slice(1)]} /></World>}>
      <Head kick="Anthropic"><h1 className="mid">Circula <Hi say="circulan">menos de una</Hi> de cada diez</h1></Head>
      <Card style={{ left: 72, top: 1120, width: 858, padding: "14px 22px" }}>
        <div className="line"><span>Acciones en total</span><b>13.680 M</b></div>
        <div className="line" style={{ opacity: prog(t, useSay("circulan") - 0.2, 0.4) }}><span>En circulación</span><b className="y">1.220 M</b></div>
        <div className="line" style={{ opacity: prog(t, man - 0.2, 0.4) }}><span>Mañana, 15 dic.</span><b className="y">+303 M · +25 %</b></div>
        <div className="line" style={{ opacity: prog(t, tres - 0.2, 0.4) }}><span>5 ene. · 19 ene. · 2 feb.</span><b>+303 · +353 · +353 M</b></div>
      </Card>
      <Src>Hasta esas cantidades, según el folleto. FinanceFeeds, 13 dic.</Src>
    </Frame>
  );
};
