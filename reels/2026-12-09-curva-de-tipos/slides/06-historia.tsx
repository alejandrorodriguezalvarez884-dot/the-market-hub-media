// The history: the 10-year minus the 3-month, the average of each quarter from 1998 (FRED T10Y3M), red under zero; the
// recessions the NBER dated (FRED USREC) tagged: 2001, 2008, 2020; and the long inversion of 2022-2024, with no
// recession up to November 2026.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bridge, Card, Frame, Ground, Head, Hi, Src, World, between, glide, prog } from "./look/curva";
import { SPREAD_Q } from "./look/curva-data";

const iq = (k: string) => SPREAD_Q.findIndex(([q]) => q === k);

export default () => {
  const t = useSeconds();
  const uno = useSay("uno"), ocho = useSay("ocho"), veinte = useSay("veinte"), duro = useSay("duró"), senal = useSay("señal");
  const cam = between({ rx: 64, rz: -6, x: -160, y: 0, z: -950, oy: 140 }, { rx: 62, rz: 6, x: 140, y: 0, z: -900, oy: 140 }, glide(prog(t, 0, 12)));
  return (
    <Frame world={<World cam={cam}><Ground /><Bridge s={SPREAD_Q} step={11} grow={prog(t, 0, 3)} marks={[
      { i: iq("2001-T2"), text: "2001", tone: "red", at: prog(t, uno - 0.3, 0.4) },
      { i: iq("2008-T1"), text: "2008", tone: "red", at: prog(t, ocho - 0.3, 0.4) },
      { i: iq("2020-T1"), text: "2020", tone: "red", at: prog(t, veinte - 0.3, 0.4) },
    ]} /></World>}>
      <Head kick="Desde 1998"><h1 className="mid">Una <Hi say="señal">señal</Hi>, no una promesa</h1></Head>
      <Card say={duro} tone="amber" style={{ left: 72, top: 1120, width: 420, padding: "16px 22px" }}>
        <span className="lab">Invertida</span><span className="num sm">2 años</span><small>25 oct. 2022 – 12 dic. 2024</small>
      </Card>
      <Card say={senal} style={{ left: 512, top: 1120, width: 418, padding: "16px 22px" }}>
        <span className="lab">Recesión después</span><b style={{ fontSize: 34, lineHeight: 1.15 }}>Ninguna hasta nov. de 2026</b>
      </Card>
      <Src>10 años menos 3 meses, media de cada trimestre (en rojo, bajo cero). FRED (T10Y3M; recesiones del NBER, USREC).</Src>
    </Frame>
  );
};
