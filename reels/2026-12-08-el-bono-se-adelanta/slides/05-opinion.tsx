// The reel's opinion, said as one. No figures of its own: it reads the three scenes before.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Dam, Frame, Head, Hi, World, between, glide, prog } from "./look/presa";

export default () => {
  const t = useSeconds();
  const year = useSay("Este");
  const cam = between({ rx: 70, rz: -20, x: -700, y: 0, z: -900, oy: 120 }, { rx: 66, rz: -32, x: -620, y: 0, z: -1050, oy: 140 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Dam /></World>}>
      <Head kick="Nuestra opinión"><h1>La Fed <Hi say="Firma" tone="amber">firma</Hi> lo que el bono ya cobra</h1></Head>
      <Card say={year} tone="key" style={{ left: 72, top: 1130, width: 820 }}>
        <span className="serif" style={{ fontSize: 40, lineHeight: 1.2 }}>En 2026, quien ha puesto el precio del dinero ha sido <b>el mercado</b>, no la Fed.</span>
      </Card>
    </Frame>
  );
};
