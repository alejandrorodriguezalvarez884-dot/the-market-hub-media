// The close: the camera pulls back from the vault while the question is asked.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Hall3D, Head, Hi, Sign, World, between, glide, prog } from "./look/boveda";

export default () => {
  const t = useSeconds();
  const read = useSay("leo");
  const cam = between({ rx: 62, rz: -20, x: 200, y: -60, z: -700, oy: 160 }, { rx: 66, rz: -30, x: -200, y: 40, z: -1250, oy: 140 }, glide(prog(t, 0, 7)));
  return (
    <Frame world={<World cam={cam}><Hall3D turn={0.15 + glide(prog(t, 0, 7)) * 0.2} swap={1} /></World>}>
      <Head kick="Bitcoin y el cifrado"><h1>¿Le dará <Hi say="tiempo" tone="amber">tiempo a cambiar</Hi> su cerradura?</h1></Head>
      <Card say={read} style={{ left: 72, top: 1220, width: 560, padding: "18px 24px" }}>
        <Sign>Te leo en comentarios</Sign>
      </Card>
    </Frame>
  );
};
