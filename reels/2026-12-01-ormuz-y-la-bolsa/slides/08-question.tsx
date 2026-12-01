// The close: the camera pulls back over the channel while the question is asked.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Channel, Frame, Head, Hi, Sign, Tankers, World, between, glide, prog } from "./look/estrecho";

export default () => {
  const t = useSeconds();
  const read = useSay("leo");
  const cam = between({ rx: 70, rz: -18, x: -400, y: 0, z: -1100, oy: 50 }, { rx: 66, rz: -28, x: -500, y: 0, z: -1450, oy: 90 }, glide(prog(t, 0, 7)));
  return (
    <Frame world={<World cam={cam}><Channel /><Tankers p={1} /></World>}>
      <Head kick="Ormuz y la bolsa"><h1>¿<Hi say="aprendido" tone="amber">Ha aprendido</Hi>, o <Hi say="confiando" tone="ice">se confía</Hi>?</h1></Head>
      <Card say={read} style={{ left: 72, top: 1180, width: 560, padding: "18px 24px" }}>
        <Sign>Te leo en comentarios</Sign>
      </Card>
    </Frame>
  );
};
