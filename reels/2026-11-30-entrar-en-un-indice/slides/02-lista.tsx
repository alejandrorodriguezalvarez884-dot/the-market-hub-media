// The example: an index is a list of companies, each with its weight, like a group photo where the tallest get in and
// the tallest take the most room. Made-up, marked "Ejemplo".
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Ej, Frame, Ground, Head, Hi, Photo, World, between, glide, prog } from "./look/foto";

export default () => {
  const t = useSeconds();
  const foto = useSay("foto");
  const cam = between({ rx: 66, rz: -20, x: 0, y: 0, z: -900, oy: 140 }, { rx: 62, rz: -30, x: -80, y: 0, z: -820, oy: 140 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Ground /><Photo show={prog(t, 0, 2.2)} tags={t > foto} /></World>}>
      <Head kick="Qué es un índice"><h1 className="mid">Una lista, cada uno con su <Hi say="peso">peso</Hi></h1></Head>
      <Card say="foto" style={{ left: 72, top: 1150, width: 560, padding: "16px 24px" }}>
        <Ej /><span style={{ display: "block", fontSize: 31 }}>Una <b>foto de grupo</b>: entran los más altos, y el más alto ocupa más sitio</span>
      </Card>
      <Card say="alto" tone="amber" style={{ left: 652, top: 1150, width: 278, padding: "16px 22px" }}>
        <span className="lab">En bolsa</span><span style={{ display: "block", fontSize: 30 }}>Altura = <b>tamaño</b> de la empresa</span>
      </Card>
    </Frame>
  );
};
