// Nvidia at 18:07 in Spain (Yahoo Finance: 138.64 dollars, +0.63 %). A call at 130 expiring at that price would be
// worth the gap, 8.64 dollars (computed here, without the premium; not the quote of any real option); a put at 130, nothing.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Head, Hi, Logo, Payoff, Post, Ring, Src, Strike, World, between, ease, es, glide, prog } from "./look/umbral";

const S = { lo: 110, hi: 150, px: 12, step: 2, big: 10, unit: " $" };
export default () => {
  const t = useSeconds();
  const p = useSay("cotiza"), d = useSay("diferencia,"), n = useSay("nada.");
  const cam = between({ rx: 64, rz: -20, x: 0, y: 0, z: -220, oy: 150 }, { rx: 60, rz: 16, x: 0, y: 0, z: -240, oy: 150 }, glide(prog(t, 0, 12)));
  const r = ease(prog(t, p, 1.4));
  const price = 130 + 8.64 * r;
  const call = ease(prog(t, d - 0.3, 1));
  return (
    <Frame world={<World cam={cam}>
      <Post s={S} />
      <Strike s={S} at={130} front label={<span className="pt y">130 $</span>} />
      <Ring s={S} at={price} label={<span className="pt">{es(price, 2)} $</span>} />
      <Payoff s={S} strike={130} price={price} call={call} callLabel={call > 0.3 ? <span className="pt g">call 8,64 $</span> : undefined} />
    </World>}>
      <Head kick="Hoy, 18:07 en España"><h1 className="mid"><Logo name="nvidia" h={64} style={{ marginRight: 14 }} />Nvidia, a <Hi say="cotiza">138,64 $</Hi></h1></Head>
      <Card say={d} tone="up" style={{ left: 72, top: 1170, width: 420, padding: "14px 22px" }}>
        <span className="lab">Call a 130 $</span><span className="num sm">8,64 $</span><small>si venciera a ese precio</small>
      </Card>
      <Card say={n} tone="down" style={{ left: 512, top: 1170, width: 418, padding: "14px 22px" }}>
        <span className="lab">Put a 130 $</span><span className="num sm">0 $</span><small>está por encima</small>
      </Card>
      <Src>Nvidia, 138,64 $ (+0,63 %), a las 18:07 de España. Yahoo Finance. Cálculo de Market Hub, sin la prima; no es el precio de ninguna opción real.</Src>
    </Frame>
  );
};
