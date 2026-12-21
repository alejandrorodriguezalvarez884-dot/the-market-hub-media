// The index is a list: Anthropic in, CoreWeave out (Yahoo Finance / Investing.com); JPMorgan's estimate of its weight,
// 2.78 %; the funds that copy it usually buy at Friday's close (The Motley Fool): that day +12.8 %, today −8.0 % at 18:06
// in Spain (Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { ANT, Bill, CRWV, Card, Frame, Head, Hi, Hundred, Logo, Src, World, between, ease, glide, prog } from "./look/cesta";

export default () => {
  const t = useSeconds();
  const en = useSay("entró"), w = useSay("pesará"), v = useSay("viernes"), h = useSay("Hoy");
  const cam = between({ rx: 60, rz: 18, x: 0, y: 0, z: -220, oy: 190 }, { rx: 56, rz: -10, x: 0, y: 0, z: -240, oy: 210 }, glide(prog(t, 0, 12)));
  const out = ease(prog(t, en - 0.2, 1.4));
  const inn = 1 - ease(prog(t, en + 0.3, 1.4));
  return (
    <Frame world={<World cam={cam}>
      <Hundred special={{ 45: { color: ANT, lift: 420 * inn, logo: "anthropic" }, 5: { color: CRWV, lift: 460 * out, logo: "coreweave", opacity: 1 - out * 0.85 } }} />
      <Bill x={240} y={-150} z={40 + 460 * out} opacity={clamp1(out * 2) * (1 - ease(prog(t, en + 2.2, 0.6)))}><span className="zt soft">sale CoreWeave</span></Bill>
    </World>}>
      <Head kick="El índice"><h1 className="mid">No elige: es una <Hi say="lista">lista</Hi></h1></Head>
      <Card say={w} tone="amber" style={{ left: 72, top: 1150, width: 420, padding: "14px 22px" }}>
        <span className="lab">Peso estimado</span><span className="num sm">2,78 %</span><small><Logo name="anthropic" h={30} style={{ padding: 4, marginRight: 8 }} />según JPMorgan</small>
      </Card>
      <Card say={v} style={{ left: 512, top: 1150, width: 418, padding: "14px 22px" }}>
        <div className="line"><span>Viernes</span><b className="up">+12,8 %</b></div>
        {t >= h && <div className="line"><span>Hoy, 18:06</span><b className="down">−8,0 %</b></div>}
      </Card>
      <Src>Yahoo Finance (Investing.com) y The Motley Fool, 18 y 21 de diciembre; cierres y precio de las 18:06 de España, Yahoo Finance.</Src>
    </Frame>
  );
};
const clamp1 = (x: number) => Math.min(1, Math.max(0, x));
