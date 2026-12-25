// The hook: on 24 November Costco opened 26.53 $ under its last close, the day it went ex its 30 $ special dividend.
// Costco's price tower stands from frame 0 (drawn from 1,000 $ up); its top slab of 30 $ lifts off into the tray.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, COST, Card, Floor, Frame, Head, Hi, Logo, PriceTower, Src, Tray, World, between, ease, glide, priceH, prog } from "./look/tarta";

export default () => {
  const t = useSeconds();
  const d = useSay("dividendo");
  const lift = glide(prog(t, d - 0.2, 1.4));
  const cam = between({ rx: 70, rz: -18, x: 120, y: 0, z: -300, oy: 150 }, { rx: 68, rz: -4, x: 160, y: 0, z: -330, oy: 150 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={60} />
      <PriceTower x={0} price={COST.prev} slab={COST.div} lift={lift} sx={330} />
      <Tray x={330} opacity={ease(prog(t, d - 0.6, 0.5))} />
      <Bill x={0} y={0} z={priceH(COST.prev) + 30} opacity={1 - lift}><span className="dl"><b>1.097,91 $</b><span>Cierre 23 nov.</span></span></Bill>
      <Bill x={0} y={0} z={priceH(COST.open24) + 30} opacity={lift}><span className="dl"><b className="r">1.071,38 $</b><span>Apertura 24 nov.</span></span></Bill>
      <Bill x={330} y={0} z={330} opacity={lift}><span className="zt amb">30 $ por acción</span></Bill>
      <Bill x={-200} y={110} z={0}><span className="zt soft">Desde 1.040 $</span></Bill>
    </World>}>
      <Head kick="24 de noviembre"><h1><Logo name="costco" h={70} style={{ marginRight: 16, verticalAlign: "-6px" }} />abre <Hi tone="down">26 $ más abajo</Hi></h1></Head>
      <Card tone="down" style={{ left: 72, top: 1170, width: 420, padding: "14px 22px" }}>
        <span className="lab">Apertura frente al cierre</span><span className="num sm">−26,53 $</span><small>−2,4 % · de 1.097,91 $ a 1.071,38 $</small>
      </Card>
      <Card say={d} tone="amber" style={{ left: 512, top: 1170, width: 418, padding: "14px 22px" }}>
        <span className="lab">Dividendo especial</span><span className="num sm">30 $</span><small>por acción · se descontaba ese día</small>
      </Card>
      <Src>Costco (COST), cierre del 23 de noviembre y apertura del 24 de noviembre de 2026. Yahoo Finance; investingLive.</Src>
    </Frame>
  );
};
