// What would prove the thesis wrong: the price of money. The 10-year yield, 4.163 % on 31 Dec 2025
// and 4.913 % today at 17:52 Madrid (Yahoo Finance, ^TNX).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Chips, Frame, Ground, Head, Hi, Session, Src, Stacks, World, between, glide, prog } from "./look/pila";

export default () => {
  const t = useSeconds();
  const bond = useSay("bono"), today = useSay("noventa"), back = useSay("torre");
  const cam = between({ rx: 66, rz: -20, x: -400, y: 0, z: -1300, oy: 380 }, { rx: 68, rz: -34, x: 595, y: 0, z: -950, oy: 440 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}><Ground><Session opacity={0.35} /><Chips opacity={0.35} /><Stacks ghost={1} /></Ground></World>}>
      <Head kick="Lo que me haría cambiar de idea" tone="up"><h1>Que fuera <Hi say="precio" tone="amber">el precio del dinero</Hi></h1></Head>
      <Card say={bond} tone="amber" style={{ left: 72, top: 1150, width: 520 }}>
        <span className="lab">Bono a 10 años de EE. UU.</span>
        <span className="num sm">4,16 → <Num4 at={today} /></span>
        <small>31 dic 2025 · hoy, 17:52</small>
      </Card>
      <Card say={back} tone="up" style={{ left: 620, top: 1150, width: 330 }}>
        <span className="lab">Si el bono baja</span>
        <span className="serif" style={{ fontSize: 36, lineHeight: 1.15, color: "#f3f6fb" }}>y la torre vuelve a crecer</span>
      </Card>
      <Src>Yahoo Finance (^TNX). Lo que rinde el bono compite con lo que se paga por los beneficios de una acción.</Src>
    </Frame>
  );
};
const Num4: React.FC<{ at: number }> = ({ at }) => {
  const t = useSeconds();
  return <span style={{ opacity: t >= at - 0.2 ? 1 : 0.25 }}>4,91 %</span>;
};
