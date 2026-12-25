// The price that day: three towers drawn from 1,000 $ up - close of 23 Nov, open of 24 Nov, close of 24 Nov - and the
// 30 $ slab of the dividend beside them for scale (Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, COST, Card, Floor, Frame, Head, Hi, PriceTower, Src, World, between, ease, glide, priceH, prog, BASE } from "./look/tarta";

export default () => {
  const t = useSeconds();
  const o = useSay("abrió"), g = useSay("grande"), c = useSay("cerró");
  const cam = between({ rx: 72, rz: -10, x: -60, y: 0, z: -480, oy: 230 }, { rx: 70, rz: 8, x: 120, y: 0, z: -500, oy: 230 }, glide(prog(t, 0, 12)));
  const go = ease(prog(t, o - 0.2, 0.6)), gc = ease(prog(t, c - 0.2, 0.6)), gg = ease(prog(t, g, 0.6));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={60} />
      <PriceTower x={-260} price={COST.prev} color="#7a7264" />
      <PriceTower x={0} price={COST.open24} opacity={go} />
      <PriceTower x={260} price={COST.close24} opacity={gc} />
      <PriceTower x={470} price={BASE30} slab={30} opacity={gg} color="#e08a00" />
      <Bill x={-260} y={0} z={priceH(COST.prev) + 30}><span className="dl"><b>1.097,91 $</b><span>Cierre 23 nov.</span></span></Bill>
      <Bill x={0} y={0} z={priceH(COST.open24) + 30} opacity={go}><span className="dl"><b className="r">1.071,38 $</b><span>Apertura 24</span></span></Bill>
      <Bill x={260} y={0} z={priceH(COST.close24) + 30} opacity={gc}><span className="dl"><b>1.091,71 $</b><span>Cierre 24</span></span></Bill>
      <Bill x={470} y={0} z={30 * 9 + 30} opacity={gg}><span className="zt amb">30 $</span></Bill>
    </World>}>
      <Head kick="Costco, 24 de noviembre"><h1 className="mid">El precio <Hi say="bajar" tone="down">baja</Hi> más o menos lo repartido</h1></Head>
      <Card say={c} tone="key" style={{ left: 72, right: 150, top: 1180, padding: "14px 26px" }}>
        <span className="lab">Después, el mercado</span>Cerró a <b>1.091,71 $</b>: compras y ventas, no el calendario
      </Card>
      <Src>Costco (COST), torres desde 1.040 $. Cierre del 23 y apertura y cierre del 24 de noviembre de 2026. Yahoo Finance.</Src>
    </Frame>
  );
};
const BASE30 = BASE + 30;
