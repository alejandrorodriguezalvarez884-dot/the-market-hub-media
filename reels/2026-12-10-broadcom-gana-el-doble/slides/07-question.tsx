// The close: the camera pulls back over the whole floor while the question is asked.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Chips, Frame, Ground, Head, Hi, Session, Sign, Stacks, World, between, glide, prog } from "./look/pila";

export default () => {
  const t = useSeconds();
  const read = useSay("leo");
  const cam = between({ rx: 66, rz: -30, x: -300, y: 0, z: -1300, oy: 330 }, { rx: 60, rz: -36, x: -450, y: 0, z: -1800, oy: 330 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Ground><Session /><Chips /><Stacks ghost={1} /></Ground></World>}>
      <Head kick="Broadcom y la bolsa"><h1>¿Pesa más <Hi say="duda" tone="up">la duda</Hi> o <Hi say="dinero" tone="amber">el dinero</Hi>?</h1></Head>
      <Card say={read} style={{ left: 72, top: 1180, width: 560, padding: "18px 24px" }}>
        <Sign>Te leo en comentarios</Sign>
      </Card>
    </Frame>
  );
};
