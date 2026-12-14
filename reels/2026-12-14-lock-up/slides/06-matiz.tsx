// The nuance: being able to sell is not selling. The founders stay locked until November 2027; on 21 Dec Anthropic joins
// the Nasdaq 100 and JPMorgan estimates the index funds' buying at about 12,700 M$, about 104 M shares at Friday's price
// (FinanceFeeds, 13 Dec): the green cube, against the 303 M of tomorrow.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { AntWorld, ANT, Card, Frame, Head, Hi, Src, World, between, glide, prog } from "./look/presa";

export default () => {
  const t = useSeconds();
  const nas = useSay("Nasdaq");
  const cam = between({ rx: 58, rz: 18, x: 0, y: 60, z: -1000, oy: -80 }, { rx: 62, rz: -8, x: 0, y: 120, z: -900, oy: -80 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}><AntWorld rel={ANT.tranches[0]} open={[1]} buy={prog(t, nas, 1.2)} tags={0} fresh={1} /></World>}>
      <Head kick="Ojo al matiz"><h1 className="mid">Poder vender <Hi say="vender.">no es vender</Hi></h1></Head>
      <Card say="vender." style={{ left: 72, top: 1090, width: 858, padding: "14px 22px" }}>
        <div className="line"><span>Fundadores</span><b>bloqueados hasta nov. 2027</b></div>
      </Card>
      <Card say={nas} tone="key" style={{ left: 72, top: 1200, width: 858, padding: "14px 22px" }}>
        <span className="lab">21 dic. · entra en el Nasdaq 100</span>
        <b style={{ fontSize: 36 }}>Compras de los fondos: <span className="y">~12.700 M$</span></b>
        <small style={{ color: "#b3a993" }}>unos 104 M de acciones (cubo verde), según JPMorgan</small>
      </Card>
      <Src style={{ top: 1400 }}>FinanceFeeds, 13 dic.</Src>
    </Frame>
  );
};
