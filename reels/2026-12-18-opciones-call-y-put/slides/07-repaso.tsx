// The recap: the call, the right to buy; the put, the right to sell; a premium is paid, and at expiry it is worth the
// gap or nothing. The two tickets on the floor around the post.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Head, Hi, Post, Ring, Strike, Ticket, World, between, glide, prog } from "./look/umbral";

const S = { lo: 70, hi: 130, px: 8, step: 5, big: 1000 };
export default () => {
  const t = useSeconds();
  const v = useSay("vender."), p = useSay("vencer,");
  const cam = between({ rx: 58, rz: 26, x: 0, y: 0, z: -220, oy: 150 }, { rx: 62, rz: -10, x: 0, y: 0, z: -200, oy: 150 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}>
      <Post s={S} />
      <Strike s={S} at={100} />
      <Ring s={S} at={100 + 12 * Math.sin(t * 1.6)} />
      <Ticket x={-350} y={-40} kind="call"><span className="row2">derecho a <b>comprar</b></span></Ticket>
      <Ticket x={350} y={-40} kind="put" show={v > 0 ? Math.min(1, Math.max(0, (t - v + 1.2) / 0.6)) : 1}><span className="row2">derecho a <b>vender</b></span></Ticket>
    </World>}>
      <Head kick="Repaso"><h1>Call, <Hi say="comprar." tone="up">comprar</Hi>. Put, <Hi say="vender." tone="down">vender</Hi>.</h1></Head>
      <Card say={p} tone="key" style={{ left: 72, top: 1170, width: 858, padding: "14px 22px" }}>
        <b style={{ fontSize: 32 }}>Al vencer: <span className="y">la diferencia o cero</span>.</b>
      </Card>
    </Frame>
  );
};
