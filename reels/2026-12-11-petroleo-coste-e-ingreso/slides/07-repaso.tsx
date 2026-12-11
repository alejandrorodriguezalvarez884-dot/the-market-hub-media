// Recap over the whole world: the barrel at today's price (77.39 $, Yahoo Finance), the pipe and the runway, and today's
// four moves (Yahoo Finance, 18:07 in Spain).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Barrel, Card, Frame, Ground, Head, Hi, Movers, Sides, World, between, glide, prog } from "./look/barril";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 54, rz: -12, x: 0, y: 0, z: -2200, oy: 200 }, { rx: 56, rz: 12, x: 0, y: 0, z: -2150, oy: 200 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Ground /><Sides /><Barrel price={77.39} />
      <Movers items={[{ x: -720, v: -5.2, name: "Exxon" }, { x: -420, v: -5.2, name: "Chevron" }, { x: 420, v: 11.0, name: "United" }, { x: 720, v: 12.8, name: "Alaska" }]} /></World>}>
      <Head kick="Repaso"><h1 className="mid"><Hi say="ingreso" tone="down">Ingreso</Hi> para unos, <Hi say="coste" tone="up">coste</Hi> para otros</h1></Head>
      <Card say="parte" tone="key" style={{ left: 72, top: 1180, width: 858, padding: "16px 22px" }}>
        <b style={{ fontSize: 36 }}>Cuando se mueve el barril, la bolsa se parte en dos</b>
      </Card>
    </Frame>
  );
};
