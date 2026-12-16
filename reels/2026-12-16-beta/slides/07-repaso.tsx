// Recap on the example's swell (made-up numbers): above 1 a stock amplifies the market, below 1 it dampens it.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Ej, Frame, Harbour, Head, Hi, Tag, World, between, clamp, glide, prog, swell } from "./look/ola";

export default () => {
  const t = useSeconds();
  const amp = useSay("amplifica."), amo = useSay("amortigua.");
  const cam = between({ rx: 56, rz: -10, x: 0, y: -40, z: -850, oy: 120 }, { rx: 60, rz: 12, x: 0, y: -40, z: -800, oy: 120 }, glide(prog(t, 0, 10)));
  const w = swell(t, 3.5);
  return (
    <Frame world={<World cam={cam}><Harbour sea={w} gauge={[-9, 9]} boats={[
      { move: 0.4 * w, hull: "red", label: <Tag name="Menos de 1" tone="red" /> },
      { move: w, hull: "amber", label: <Tag name="Beta 1" tone="amber" /> },
      { move: 2 * w, hull: "blue", label: <Tag name="Más de 1" tone="blue" /> },
    ]} /></World>}>
      <Head kick="Repaso"><h1 className="mid">Beta: <Hi say="encima">amplifica</Hi> o amortigua</h1></Head>
      <Card say={amp} style={{ left: 72, top: 1180, width: 858, padding: "14px 22px" }}>
        <Ej />
        <div className="line" style={{ borderTop: 0 }}><span>Más de 1</span><b className="y">amplifica</b></div>
        <div className="line" style={{ opacity: clamp(prog(t, amo - 0.2, 0.4)) }}><span>Menos de 1</span><b>amortigua</b></div>
      </Card>
    </Frame>
  );
};
