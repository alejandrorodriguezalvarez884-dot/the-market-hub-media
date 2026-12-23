// The recap: the street again, all five towers at their real height, and three short lines.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Floor, Frame, Head, Hi, SECTORS, Tower, World, between, glide, prog } from "./look/barrio";

export default () => {
  const t = useSeconds();
  const s = useSay("salas"), d = useSay("dentro");
  const cam = between({ rx: 66, rz: -24, x: 0, y: 0, z: -460, oy: 340 }, { rx: 64, rz: 20, x: 0, y: 0, z: -480, oy: 340 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Floor step={60} />{SECTORS.map((x, i) => <Tower key={x.key} i={i} />)}</World>}>
      <Head kick="Repaso"><h1 className="mid">La casa y sus <Hi say="salas">salas</Hi></h1></Head>
      <Card style={{ left: 72, right: 150, top: 1120, padding: "10px 26px" }}>
        <div className="line"><span>El índice</span><b>la casa</b></div>
        <div className="line" style={{ opacity: t >= s - 0.2 ? 1 : 0.15 }}><span>Los sectores</span><b>las salas</b></div>
        <div className="line" style={{ opacity: t >= d - 0.2 ? 1 : 0.15 }}><span>Rotar</span><b className="y">el dinero cambia de sala</b></div>
      </Card>
    </Frame>
  );
};
