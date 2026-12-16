// The example anyone can picture, made-up numbers: one wave of one metre; one boat rises a metre, the light one two, the
// moored one hardly moves.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Ej, Frame, Harbour, Head, Hi, Tag, World, between, ease, glide, prog, swell } from "./look/ola";

export default () => {
  const t = useSeconds();
  const ola = useSay("ola"), a = useSay("Una"), b = useSay("ligera,"), c = useSay("amarrada");
  const cam = between({ rx: 56, rz: -18, x: 0, y: -40, z: -850, oy: 120 }, { rx: 62, rz: 16, x: 0, y: -40, z: -750, oy: 120 }, glide(prog(t, 0, 12)));
  const w = 4 * ease(prog(t, ola, 1)) * Math.cos(Math.max(0, t - ola - 1) * 1.6);
  return (
    <Frame world={<World cam={cam}><Harbour sea={w} gauge={[-9, 9]} boats={[
      { move: w, hull: "amber", label: <Tag name="1 metro" tone="amber" />, show: 0.3 + 0.7 * ease(prog(t, a - 0.2, 0.5)) },
      { move: 2 * w, hull: "blue", label: <Tag name="2 metros" tone="blue" />, show: 0.3 + 0.7 * ease(prog(t, b - 0.2, 0.5)) },
      { move: 0.1 * w, hull: "red", label: <Tag name="Casi nada" tone="red" />, show: 0.3 + 0.7 * ease(prog(t, c - 0.2, 0.5)) },
    ]} /></World>}>
      <Head kick="Piensa en esto"><h1 className="mid">Una ola y <Hi say="barcas">tres barcas</Hi></h1></Head>
      <Card say={ola} tone="key" style={{ left: 72, top: 1200, width: 858, padding: "14px 22px" }}>
        <Ej /><b style={{ fontSize: 36, display: "block" }}>La ola es el mercado. <span className="y">Cada barca, una acción.</span></b>
      </Card>
    </Frame>
  );
};
