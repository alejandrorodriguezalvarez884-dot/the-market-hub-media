// The example anyone can picture, with made-up numbers: a company of 100 shares, 20 trading and 80 behind the dam; a gate
// opens, 20 more come out and the shares that can be sold double.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Ej, ExWorld, Frame, Head, Hi, World, between, glide, prog } from "./look/presa";

export default () => {
  const t = useSeconds();
  const gate = useSay("compuerta"), dup = useSay("duplican");
  const cam = between({ rx: 58, rz: -20, x: 0, y: -200, z: -1300, oy: -40 }, { rx: 62, rz: 14, x: 0, y: -120, z: -1200, oy: -40 }, glide(prog(t, 0, 11)));
  const go = glide(prog(t, gate, 2.2));
  return (
    <Frame world={<World cam={cam}><ExWorld rel={20 * go} open={go} /></World>}>
      <Head kick="Piensa en esto"><h1 className="mid">Cien acciones y <Hi say="presa">una presa</Hi></h1></Head>
      <Card say={dup} tone="key" style={{ left: 72, top: 1200, width: 858, padding: "16px 22px" }}>
        <Ej /><b style={{ fontSize: 38, display: "block" }}>De 20 a 40 acciones que pueden venderse: <span className="y">el doble</span></b>
      </Card>
    </Frame>
  );
};
