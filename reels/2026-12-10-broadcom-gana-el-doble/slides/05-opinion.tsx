// The reel's opinion, said as one. No figures of its own: it reads the scenes before.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Chips, Frame, Ground, Head, Hi, Session, Stacks, World, between, glide, prog } from "./look/pila";

export default () => {
  const t = useSeconds();
  const rec = useSay("despeja");
  const cam = between({ rx: 66, rz: -40, x: 300, y: 0, z: -1200, oy: 380 }, { rx: 62, rz: -20, x: -400, y: 0, z: -1500, oy: 380 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground><Session /><Chips /><Stacks ghost={1} /></Ground></World>}>
      <Head kick="Nuestra opinión" tone="amber"><h1 className="mid">La bolsa no duda de que vende; <Hi say="cuánto" tone="amber">duda de cuánto dura</Hi></h1></Head>
      <Card say={rec} tone="key" style={{ left: 72, top: 1150, width: 820 }}>
        <span className="serif" style={{ fontSize: 40, lineHeight: 1.2 }}>Esa duda <b>no la despeja</b> un trimestre récord.</span>
      </Card>
    </Frame>
  );
};
