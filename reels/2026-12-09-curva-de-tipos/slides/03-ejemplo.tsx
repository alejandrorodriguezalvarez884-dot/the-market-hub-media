// The loan to a friend, made up and marked "Ejemplo": a week, a year, ten years - the longer the money is tied up, the
// more is asked for it. Three pale towers rise one by one on the road.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Ej, Frame, Ground, Head, Hi, Road, Towers, World, between, glide, prog } from "./look/curva";

export default () => {
  const t = useSeconds();
  const semana = useSay("semana"), diez = useSay("diez");
  const cam = between({ rx: 62, rz: -20, x: -100, y: 0, z: -1250, oy: 40 }, { rx: 60, rz: -6, x: 0, y: 0, z: -1200, oy: 40 }, glide(prog(t, 0, 12)));
  return (
    <Frame world={<World cam={cam}><Ground /><Road labels={["1 semana", "1 año", "10 años", ""]} />
      <Towers vals={[0.5, 2, 4.5]} tone="grn" decimals={1} grow={[prog(t, semana - 0.2, 0.8), prog(t, (semana + diez) / 2, 0.8), prog(t, diez - 0.2, 0.9)]} /></World>}>
      <Head kick="Un préstamo"><h1 className="mid">Cuanto más lejos, <Hi say="atado">más se pide</Hi></h1></Head>
      <Card say="atado" style={{ left: 72, top: 1110, width: 858, padding: "16px 24px" }}>
        <Ej /><br /><b style={{ fontSize: 34 }}>Prestas a un amigo.</b> Si es para diez años, el dinero queda atado más tiempo: le pides más.
      </Card>
    </Frame>
  );
};
