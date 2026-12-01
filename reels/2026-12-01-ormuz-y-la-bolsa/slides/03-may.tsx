// May: on 1 May 2026 WTI closed at 101.94 $ and the S&P 500 at 7,230.12, its highest close so far (Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Channel, Frame, Head, Hi, Over, Src, World, between, ease, glide, prog } from "./look/estrecho";

export default () => {
  const t = useSeconds();
  const top = useSay("máximos");
  const cam = between({ rx: 72, rz: -24, x: -760, y: 0, z: -520, oy: 60 }, { rx: 74, rz: -34, x: -700, y: 0, z: -460, oy: 60 }, glide(prog(t, 0, 7)));
  return (
    <Frame world={<World cam={cam}><Channel upto={14 + 4 * prog(t, 0, 2)} lit={[14, 19]} />
      <Over i={17} row="oil" opacity={ease(prog(t, 0.6, 0.6))}>101,9 $<small>1 may</small></Over></World>}>
      <Head kick="Mayo · el crudo, sobre 100 $" tone="amber"><h1>Y la bolsa, <Hi say="máximos" tone="ice">en máximos</Hi></h1></Head>
      <Card say={top} tone="ice" style={{ left: 72, top: 1220, width: 620 }}>
        <span className="lab">S&amp;P 500, 1 de mayo</span>
        <span className="num sm">7.230</span>
        <small>Su cierre más alto hasta entonces</small>
      </Card>
      <Src style={{ top: 1405 }}>Cierres del 1 de mayo de 2026. Petróleo de Texas (futuro) y S&amp;P 500. Yahoo Finance.</Src>
    </Frame>
  );
};
