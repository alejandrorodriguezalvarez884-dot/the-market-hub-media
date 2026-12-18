// The call, made up (Ejemplo): pay 10 euros to keep a bike at 100 euros until Friday; at 120 it is bought at 100
// (the green tower, worth 20); at 80 it is left and the 10 are lost.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Ej, Frame, Head, Hi, Payoff, Post, Ring, Strike, World, between, ease, glide, prog } from "./look/umbral";

const S = { lo: 70, hi: 130, px: 8, step: 5, big: 10, unit: " €" };
export default () => {
  const t = useSeconds();
  const a = useSay("veinte,"), b = useSay("ochenta,"), c = useSay("call.");
  const cam = between({ rx: 62, rz: -18, x: 0, y: 0, z: -220, oy: 150 }, { rx: 60, rz: 18, x: 0, y: 0, z: -240, oy: 150 }, glide(prog(t, 0, 12)));
  const up = ease(prog(t, a - 0.8, 1.2)), down = ease(prog(t, b - 0.8, 1.4));
  const price = 100 + 20 * up - 40 * down;
  const call = up * (1 - down);
  return (
    <Frame world={<World cam={cam}>
      <Post s={S} />
      <Strike s={S} at={100} label={<span className="pt y">100 € pactados</span>} />
      <Ring s={S} at={price} label={<span className="pt">{Math.round(price)} €</span>} />
      <Payoff s={S} strike={100} price={price} call={call} callLabel={call > 0.3 ? <span className="pt g">+20 €</span> : undefined} />
    </World>}>
      <Head kick="La call"><Ej /><h1>Una <Hi say="reserva:">reserva</Hi></h1></Head>
      <Card style={{ left: 72, top: 1170, width: 420, padding: "16px 22px" }}>
        <span className="lab">Pagas</span><b style={{ fontSize: 34 }}>10 € de prima</b><small>por guardar la bici a 100 €</small>
      </Card>
      <Card say={b} tone="down" style={{ left: 512, top: 1170, width: 418, padding: "16px 22px" }}>
        <span className="lab">Si vale 80 €</span><b style={{ fontSize: 34 }}>la dejas</b><small>y pierdes los 10 €</small>
      </Card>
      <Card say={c} tone="key" style={{ left: 72, top: 1330, width: 858, padding: "12px 22px" }}>
        <b style={{ fontSize: 32 }}>Call: <span className="y">el derecho a comprar</span></b>
      </Card>
    </Frame>
  );
};
