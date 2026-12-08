// The close: the camera pulls back over the dam while the question is asked.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Dam, Frame, Head, Hi, Sign, World, between, glide, prog } from "./look/presa";

export default () => {
  const t = useSeconds();
  const read = useSay("leo");
  const cam = between({ rx: 70, rz: -20, x: -600, y: 0, z: -1000, oy: 100 }, { rx: 64, rz: -30, x: -700, y: 0, z: -1350, oy: 130 }, glide(prog(t, 0, 7)));
  return (
    <Frame world={<World cam={cam}><Dam /></World>}>
      <Head kick="La Fed y el bono"><h1>¿Quién pone el precio: <Hi say="Fed" tone="up">la Fed</Hi> o <Hi say="bono" tone="amber">el bono</Hi>?</h1></Head>
      <Card say={read} style={{ left: 72, top: 1180, width: 560, padding: "18px 24px" }}>
        <Sign>Te leo en comentarios</Sign>
      </Card>
    </Frame>
  );
};
