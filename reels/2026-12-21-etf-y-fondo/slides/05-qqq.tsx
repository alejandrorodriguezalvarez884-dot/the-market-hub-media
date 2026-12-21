// The QQQ today: one thin tower for each five-minute bar (Yahoo Finance, Spain's time), standing from a base of 670
// dollars, rising in turn with the voice; the first, the low and the last are tagged. At the end, the classic fund's
// single tower, with no figure: its price comes tonight, at the close.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Box, Card, Floor, Frame, Head, Hi, Src, World, between, ease, es, glide, paint, prog } from "./look/cesta";
import { QQQ } from "./look/qqq";

const BASE = 670, PX = 34, W = 16, STEP = 22;
const X0 = -((QQQ.length - 1) * STEP) / 2;
const LOW = QQQ.reduce((m, q, i) => (q[1] < QQQ[m][1] ? i : m), 0);
const GREYF = { top: "#efe7d7", front: "repeating-linear-gradient(180deg, rgba(23,20,15,0.25) 0 6px, transparent 6px 12px)", side: "rgba(23,20,15,0.12)" };
export default () => {
  const t = useSeconds();
  const a = useSay("Hoy"), b = useSay("bajó"), n = useSay("ahora"), f = useSay("fondo clásico");
  const cam = between({ rx: 68, rz: -4, x: 60, y: 0, z: -420, oy: 110 }, { rx: 64, rz: 6, x: 60, y: 0, z: -440, oy: 110 }, glide(prog(t, 0, 13)));
  // the bars reach the low when "bajó" is said and the last one when "ahora" is
  const upto = (k: number) => (k <= LOW ? mixT(a, b, k / LOW) : mixT(b, n, (k - LOW) / (QQQ.length - 1 - LOW)));
  const ghost = ease(prog(t, f, 0.8));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={56} />
      {QQQ.map(([hh, p], k) => {
        const g = ease(prog(t, upto(k) - 0.3, 0.5));
        const h = (p - BASE) * PX * g;
        return <Box key={hh} x={X0 + k * STEP - W / 2} y={-W / 2} w={W} d={W} h={h} faces={paint(k === LOW ? "#d6402f" : k === QQQ.length - 1 ? "#e08a00" : "#3d382f")} />;
      })}
      <Bill x={X0 + 40} y={0} z={(QQQ[0][1] - BASE) * PX + 20} opacity={ease(prog(t, a, 0.5))}><span className="bt"><span className="nm">15:30</span><span className="v">680,09 $</span></span></Bill>
      <Bill x={X0 + LOW * STEP} y={0} z={(QQQ[LOW][1] - BASE) * PX + 20} opacity={ease(prog(t, b, 0.5))}><span className="bt"><span className="nm red">16:05</span><span className="v r">673,60 $</span></span></Bill>
      <Bill x={X0 + (QQQ.length - 1) * STEP - 50} y={0} z={(QQQ[QQQ.length - 1][1] - BASE) * PX + 20} opacity={ease(prog(t, n, 0.5))}><span className="bt"><span className="nm amber">18:06</span><span className="v">674,41 $</span></span></Bill>
      <Box x={X0 + (QQQ.length + 5) * STEP - 30} y={-30} w={60} d={60} h={200 * ghost} faces={GREYF} opacity={ghost} />
      <Bill x={X0 + (QQQ.length + 5) * STEP + 20} y={0} z={250} opacity={ghost}><span className="bt"><span className="nm" style={{ background: "#7a7264" }}>Fondo</span><span className="v" style={{ color: "#7a7264" }}>al cierre</span></span></Bill>
    </World>}>
      <Head kick="El QQQ hoy, cada 5 minutos"><h1 className="mid">Un precio <Hi say="ahora">a cada momento</Hi></h1></Head>
      <Card say={f} style={{ left: 72, right: 150, top: 1200, padding: "14px 24px" }}>
        Un fondo clásico que copiara lo mismo daría <b>un solo precio</b>, esta noche.
      </Card>
      <Src>QQQ, barras de 5 minutos de hoy, hora de España; las torres parten de 670 $. Yahoo Finance, a las 18:06.</Src>
    </Frame>
  );
};
const mixT = (x: number, y: number, p: number) => x + (y - x) * p;
