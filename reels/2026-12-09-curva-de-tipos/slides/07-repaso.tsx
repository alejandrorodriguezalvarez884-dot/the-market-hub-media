// Recap: the curve puts what is paid at each term in a row; normally it rises; inverted, the market expects lower rates.
// Today's towers (Yahoo Finance, 17:51 in Spain) with the 2023 ones ghosted beside them (FRED).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, Road, Towers, World, between, glide, prog } from "./look/curva";
import { TODAY } from "./look/curva-data";

export default () => {
  const t = useSeconds();
  const suba = useSay("suba"), invierte = useSay("invierte");
  const cam = between({ rx: 58, rz: 16, x: 60, y: 0, z: -1250, oy: 40 }, { rx: 62, rz: 4, x: 0, y: 0, z: -1200, oy: 40 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Ground /><Road /><Towers vals={TODAY} /></World>}>
      <Head kick="Repaso"><h1 className="mid">Lo normal: <Hi say="suba" tone="up">que suba</Hi></h1></Head>
      <Card say={suba} tone="up" style={{ left: 72, top: 1130, width: 420, padding: "16px 22px" }}>
        <span className="lab">Normal</span><b style={{ fontSize: 34, lineHeight: 1.15 }}>El largo paga más que el corto</b>
      </Card>
      <Card say={invierte} tone="down" style={{ left: 512, top: 1130, width: 418, padding: "16px 22px" }}>
        <span className="lab">Invertida</span><b style={{ fontSize: 34, lineHeight: 1.15 }}>El mercado espera tipos más bajos</b>
      </Card>
    </Frame>
  );
};
