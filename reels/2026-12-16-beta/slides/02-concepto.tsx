// The definition: how much a stock moves, on average, when the market moves 1 %. Beta 1 rises as much as the sea; beta 2,
// twice as much (made-up numbers on the example's swell).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Ej, Frame, Harbour, Head, Hi, Tag, World, between, clamp, ease, glide, prog, swell } from "./look/ola";

export default () => {
  const t = useSeconds();
  const one = useSay("uno,"), two = useSay("dos,");
  const cam = between({ rx: 60, rz: 12, x: 0, y: -40, z: -800, oy: 120 }, { rx: 56, rz: -10, x: 0, y: -40, z: -750, oy: 120 }, glide(prog(t, 0, 11)));
  const w = swell(t, 4) * ease(prog(t, 0.2, 1));
  return (
    <Frame world={<World cam={cam}><Harbour sea={w} gauge={[-9, 9]} boats={[
      { move: w, hull: "amber", label: <Tag name="Beta 1" tone="amber" />, show: ease(prog(t, one - 0.3, 0.5)) },
      { move: 2 * w, hull: "blue", label: <Tag name="Beta 2" tone="blue" />, show: ease(prog(t, two - 0.3, 0.5)) },
      { move: 0, hull: "red", show: 0 },
    ]} /></World>}>
      <Head kick="Qué es"><h1 className="mid">La beta: <Hi say="mueve">cuánto te arrastra</Hi> el mercado</h1></Head>
      <Card say="uno" tone="key" style={{ left: 72, top: 1150, width: 858, padding: "14px 22px" }}>
        <Ej /><div className="line" style={{ borderTop: 0 }}><span style={{ color: "#b3a993" }}>El mercado, +1 %</span><b>Beta 1: <span className="y">+1 %</span></b></div>
        <div className="line" style={{ borderColor: "rgba(255,255,255,0.15)", opacity: clamp(prog(t, two - 0.2, 0.4)) }}><span style={{ color: "#b3a993" }}>El mercado, +1 %</span><b>Beta 2: <span className="y">+2 %</span></b></div>
      </Card>
    </Frame>
  );
};
