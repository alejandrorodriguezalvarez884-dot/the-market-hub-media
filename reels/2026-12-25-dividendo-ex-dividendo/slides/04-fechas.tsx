// The dates: announced 10 Nov, last day to buy with the right 23 Nov, record and ex-dividend date 24 Nov, paid 4 Dec.
// Four calendar tiles on the floor; the camera walks along them as the voice names them.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Floor, Frame, Head, Hi, Src, Tile, World, between, ease, glide, prog } from "./look/tarta";

const X = [-390, -130, 130, 390];
export default () => {
  const t = useSeconds();
  const reg = useSay("registro"), ex = useSay("ex-dividendo"), buy = useSay("compra"), sell = useSay("vende");
  const cam = between({ rx: 66, rz: -12, x: -120, y: 0, z: -300, oy: 150 }, { rx: 64, rz: 6, x: 140, y: 0, z: -320, oy: 150 }, glide(prog(t, 0.3, 11)));
  const l = (at: number) => ease(prog(t, at, 0.6));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={60} />
      <Tile x={X[0]} day="10" month="nov." />
      <Tile x={X[1]} day="23" month="nov." lift={0.5 + 0.5 * l(buy)} />
      <Tile x={X[2]} day="24" month="nov." hot lift={0.4 + 0.6 * l(reg)} />
      <Tile x={X[3]} day="4" month="dic." />
      <Bill x={X[0]} y={0} z={210}><span className="dl"><span>Anuncio</span></span></Bill>
      <Bill x={X[1]} y={0} z={210} opacity={l(buy)}><span className="dl"><b className="g">Cobra</b><span>Último día</span></span></Bill>
      <Bill x={X[2]} y={0} z={210} opacity={l(reg)}><span className="dl"><b className="y">Registro</b><span>{t >= ex ? "y ex-dividendo" : " "}</span></span></Bill>
      <Bill x={X[3]} y={0} z={210}><span className="dl"><span>Pago</span></span></Bill>
    </World>}>
      <Head kick="Las fechas"><h1>La fecha <Hi say="ex-dividendo">ex-dividendo</Hi></h1></Head>
      <Card say={buy} tone="key" style={{ left: 72, right: 150, top: 1150, padding: "14px 26px" }}>
        <div className="line"><span>Compras el 24 o después</span><b className="y">no cobras</b></div>
        {t >= sell - 0.2 && <div className="line"><span>Quien te vende</span><b className="y">cobra</b></div>}
      </Card>
      <Src>La fecha ex-dividendo suele ser la de registro: Investor.gov (SEC). Fechas de Costco: investingLive.</Src>
    </Frame>
  );
};
