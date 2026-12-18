// The idea: an option is a contract that gives the right, not the obligation, to buy or sell a share at an agreed
// price until a date; the right is paid for (the premium). The post with the amber plate at the agreed price.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Head, Hi, Post, Ring, Strike, Ticket, World, between, ease, glide, prog } from "./look/umbral";

const S = { lo: 70, hi: 130, px: 8, step: 5, big: 1000 };
export default () => {
  const t = useSeconds();
  const pac = useSay("pactado,"), fecha = useSay("fecha."), prima = useSay("prima.");
  const cam = between({ rx: 60, rz: 20, x: 0, y: 0, z: -220, oy: 150 }, { rx: 64, rz: -16, x: 0, y: 0, z: -240, oy: 150 }, glide(prog(t, 0, 11)));
  const k = ease(prog(t, pac - 0.4, 1));
  const ring = 100 + 14 * Math.sin(t * 1.3);
  return (
    <Frame world={<World cam={cam}>
      <Post s={S} />
      <Strike s={S} at={100} show={k} label={<span className="pt y">precio pactado</span>} />
      <Ring s={S} at={ring} label={<span className="pt">precio</span>} />
      <Ticket x={-350} y={-40} kind="call" show={ease(prog(t, 0.3, 0.8))}><span className="row2">derecho a <b>comprar</b></span></Ticket>
      <Ticket x={350} y={-40} kind="put" show={ease(prog(t, 0.8, 0.8))}><span className="row2">derecho a <b>vender</b></span></Ticket>
    </World>}>
      <Head kick="La idea"><h1>Un <Hi say="derecho,">derecho</Hi>, no una obligación</h1></Head>
      <Card say={fecha} style={{ left: 72, top: 1170, width: 420, padding: "16px 22px" }}>
        <span className="lab">Hasta</span><b style={{ fontSize: 34 }}>una fecha</b><small>el vencimiento</small>
      </Card>
      <Card say={prima} tone="amber" style={{ left: 512, top: 1170, width: 418, padding: "16px 22px" }}>
        <span className="lab">La prima</span><b style={{ fontSize: 34 }}>lo que cuesta</b><small>el derecho</small>
      </Card>
    </Frame>
  );
};
