// Why it matters: more shares that can be sold for the same buyers. Field and Hanka (Journal of Finance), 1,948 lock-up
// expiries: −1.5 % against the market in three days (FinanceFeeds, 13 Dec). Tomorrow's cubes stand out in the channel.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { AntWorld, ANT, Card, Frame, Head, Hi, Num, Src, World, between, glide, prog } from "./look/presa";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 66, rz: -26, x: 0, y: 160, z: -600, oy: -80 }, { rx: 62, rz: 6, x: 0, y: 140, z: -550, oy: -80 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><AntWorld rel={ANT.tranches[0]} open={[1]} tags={0} /></World>}>
      <Head kick="Por qué se mira"><h1 className="mid">Más <Hi say="venta">a la venta</Hi>, los mismos compradores</h1></Head>
      <Card say="estudio" style={{ left: 72, top: 1110, width: 858, padding: "16px 22px" }}>
        <span className="lab">1.948 desbloqueos estudiados</span>
        <Num to={-1.5} decimals={1} suffix=" %" say="uno" className="num mid" style={{ color: "#d6402f" }} />
        <small>frente al mercado, en los tres días del desbloqueo (media)</small>
      </Card>
      <Src>Field y Hanka, Journal of Finance, citado por FinanceFeeds (13 dic.).</Src>
    </Frame>
  );
};
