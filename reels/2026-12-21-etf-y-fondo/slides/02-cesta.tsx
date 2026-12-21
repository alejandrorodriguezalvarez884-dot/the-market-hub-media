// What an ETF is: a basket of shares bought and sold on the exchange as if it were one. One share of the QQQ lifts out of
// the crate of a hundred companies (its price at 18:06 in Spain, Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { ANT, Card, Frame, Head, Hi, Hundred, Share, Src, World, between, ease, glide, prog } from "./look/cesta";

export default () => {
  const t = useSeconds();
  const e = useSay("ETF"), s = useSay("sola");
  const cam = between({ rx: 62, rz: -12, x: 0, y: 0, z: -200, oy: 170 }, { rx: 56, rz: 14, x: 0, y: 0, z: -230, oy: 200 }, glide(prog(t, 0, 7)));
  const up = ease(prog(t, s - 0.6, 1.4));
  return (
    <Frame world={<World cam={cam}>
      <Hundred special={{ 45: { color: ANT, logo: "anthropic" } }} />
      <Share x={0} y={0} z={60 + 330 * up} show={up} band="1 participación del QQQ">
        <div className="row2"><span>precio</span><b>674,41 $</b></div>
        <div className="row2"><span>dentro</span><b>100 empresas</b></div>
      </Share>
    </World>}>
      <Head kick="El concepto"><h1>Una <Hi say="cesta">cesta</Hi> que cotiza</h1></Head>
      <Card say={e} tone="key" style={{ left: 72, right: 150, top: 1160, padding: "18px 26px" }}>
        <span className="lab">ETF · Exchange-Traded Fund</span><b>Fondo cotizado:</b> se compra y se vende en bolsa, como una acción.
      </Card>
      <Src>SEC, Investor.gov. QQQ, 674,41 $ a las 18:06 de España, Yahoo Finance.</Src>
    </Frame>
  );
};
