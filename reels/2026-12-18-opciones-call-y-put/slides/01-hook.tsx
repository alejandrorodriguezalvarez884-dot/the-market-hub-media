// The hook: today is the third Friday of December, when options and futures on stocks and indices expire together;
// the S&P 500 at 18:07 in Spain (Yahoo Finance: 7,311.27, +1.59 % on 7,196.60), the ring rising on its post.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Head, Hi, Post, Ring, Ticket, World, between, ease, glide, prog } from "./look/umbral";

const S = { lo: 7100, hi: 7400, px: 1.7, step: 20, big: 100 };
export default () => {
  const t = useSeconds();
  const up = useSay("sube");
  const cam = between({ rx: 66, rz: -24, x: 0, y: 0, z: -300, oy: 150 }, { rx: 62, rz: 14, x: 0, y: 0, z: -220, oy: 150 }, glide(prog(t, 0, 12)));
  const r = ease(prog(t, up, 1.4));
  const price = 7196.6 + (7311.27 - 7196.6) * (0.35 + 0.65 * r);
  return (
    <Frame world={<World cam={cam}>
      <Post s={S} />
      <Ring s={S} at={price} label={<span className="pt g">S&P 500</span>} />
      <Ticket x={-350} y={-40} kind="call"><span className="row2">vence <b>hoy</b></span></Ticket>
      <Ticket x={350} y={-40} kind="put"><span className="row2">vence <b>hoy</b></span></Ticket>
    </World>}>
      <Head kick="Viernes, 18 de diciembre"><h1>Hoy <Hi>vencen</Hi> las opciones</h1></Head>
      <Card tone="key" style={{ left: 72, top: 1170, width: 560, padding: "16px 24px" }}>
        <span className="lab">S&P 500 · 18:07 en España</span><span className="num mid y">+1,59 %</span>
      </Card>
      <Card style={{ left: 652, top: 1170, width: 278, padding: "16px 20px" }}>
        <span className="lab">Tercer viernes</span><b style={{ fontSize: 28, lineHeight: 1.2, display: "block" }}>opciones y futuros a la vez</b>
      </Card>
    </Frame>
  );
};
