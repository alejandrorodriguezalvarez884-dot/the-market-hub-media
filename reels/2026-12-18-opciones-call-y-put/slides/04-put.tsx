// The put, made up (Ejemplo): the right to sell at an agreed 100; like insurance, at 80 it is worth the gap (the red
// tower, 20); if the price does not fall, what it cost is lost.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Ej, Frame, Head, Hi, Payoff, Post, Ring, Strike, World, between, ease, glide, prog } from "./look/umbral";

const S = { lo: 70, hi: 130, px: 8, step: 5, big: 10, unit: " €" };
export default () => {
  const t = useSeconds();
  const a = useSay("debajo,"), b = useSay("no,");
  const cam = between({ rx: 60, rz: 22, x: 0, y: 0, z: -200, oy: 150 }, { rx: 63, rz: -14, x: 0, y: 0, z: -240, oy: 150 }, glide(prog(t, 0, 11)));
  const dn = ease(prog(t, a - 0.9, 1.2)), back = ease(prog(t, b - 0.2, 1.4));
  const price = 100 - 20 * dn + 35 * back;
  const put = dn * (1 - back);
  return (
    <Frame world={<World cam={cam}>
      <Post s={S} />
      <Strike s={S} at={100} label={<span className="pt y">100 € pactados</span>} />
      <Ring s={S} at={price} label={<span className="pt">{Math.round(price)} €</span>} />
      <Payoff s={S} strike={100} price={price} put={put} putLabel={put > 0.3 ? <span className="pt r">+20 €</span> : undefined} />
    </World>}>
      <Head kick="La put"><Ej /><h1>Un <Hi say="seguro:" tone="down">seguro</Hi></h1></Head>
      <Card tone="key" style={{ left: 72, top: 1170, width: 420, padding: "16px 22px" }}>
        <span className="lab">Put</span><b style={{ fontSize: 34 }}><span className="y">derecho a vender</span></b><small>a un precio pactado</small>
      </Card>
      <Card say={b} style={{ left: 512, top: 1170, width: 418, padding: "16px 22px" }}>
        <span className="lab">Si no cae</span><b style={{ fontSize: 34 }}>no vale nada</b><small>y se pierde la prima</small>
      </Card>
    </Frame>
  );
};
