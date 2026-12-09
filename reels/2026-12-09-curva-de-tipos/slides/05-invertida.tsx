// The inverted curve: on 4 May 2023, 3 months 5.26 %, 5 years 3.29 %, 10 years 3.37 %, 30 years 3.73 % (FRED). Today's
// road fades behind; the 2023 towers stand in red on a road nearer the camera.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, Road, Src, Towers, World, between, glide, prog } from "./look/curva";
import { MAY23, TODAY } from "./look/curva-data";

export default () => {
  const t = useSeconds();
  const mayo = useSay("mayo"), diez = useSay("diez"), espera = useSay("espera");
  const cam = between({ rx: 62, rz: -10, x: 0, y: -200, z: -1400, oy: 80 }, { rx: 60, rz: 14, x: 0, y: 60, z: -1300, oy: 80 }, glide(prog(t, 0, 13)));
  return (
    <Frame world={<World cam={cam}><Ground /><Road y={-380} labels={["", "", "", ""]} opacity={0.5} /><Towers vals={TODAY} y={-380} tone="pale" showVal={false} />
      <Road y={120} /><Towers vals={MAY23} y={120} tone="red" grow={[prog(t, mayo, 0.9), prog(t, diez - 0.5, 0.9), prog(t, diez - 0.3, 0.9), prog(t, diez, 0.9)]} /></World>}>
      <Head kick="4 de mayo de 2023"><h1>La curva <Hi say="invertida" tone="down">invertida</Hi></h1></Head>
      <Card say={espera} tone="key" style={{ left: 72, top: 1150, width: 858, padding: "16px 24px" }}>
        <b style={{ fontSize: 34 }}>El corto paga más que el largo.</b> El mercado espera tipos más bajos.
      </Card>
      <Src>Deuda del Tesoro de EE. UU., 4 de mayo de 2023 (en rojo) y hoy (al fondo). FRED; Yahoo Finance.</Src>
    </Frame>
  );
};
