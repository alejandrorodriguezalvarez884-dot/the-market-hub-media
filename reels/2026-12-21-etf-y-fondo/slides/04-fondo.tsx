// A classic fund against an ETF: both are baskets; the fund gives one price a day, at the close (its net asset value),
// the ETF's price moves while the exchange is open (SEC, Investor.gov). The ETF's tag runs through the QQQ's real
// five-minute prices of today (Yahoo Finance); the fund's waits with no figure.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Crate, Cube, Frame, Head, Hi, Src, World, between, cellAt, ease, es, glide, prog, STONE } from "./look/cesta";
import { QQQ } from "./look/qqq";

const CELL = 46, GAP = 8;
const Small: React.FC<{ cx: number }> = ({ cx }) => {
  const cubes: React.ReactNode[] = [];
  for (let k = 0; k < 25; k++) {
    const i = k % 5, j = Math.floor(k / 5);
    const { x, y } = cellAt(cx, 0, 5, 5, CELL, GAP, i, j);
    cubes.push(<Cube key={k} x={x} y={y} s={CELL} color={STONE[(i * 7 + j * 3) % STONE.length]} />);
  }
  return <><Crate cx={cx} n={5} cell={CELL} gap={GAP} wall={26} />{cubes}</>;
};

export default () => {
  const t = useSeconds();
  const f = useSay("pero"), l = useSay("liquidativo"), e = useSay("ETF cambia");
  const cam = between({ rx: 60, rz: -6, x: 0, y: 0, z: -230, oy: 190 }, { rx: 58, rz: 6, x: 0, y: 0, z: -250, oy: 190 }, glide(prog(t, 0, 10)));
  const run = Math.min(QQQ.length - 1, Math.max(0, Math.floor((t - e) / 0.12)));
  const tick = t >= e ? QQQ[run] : QQQ[0];
  return (
    <Frame world={<World cam={cam}>
      <Small cx={-260} />
      <Small cx={260} />
      <Bill x={-250} y={190} z={60}><span className="zt soft">Fondo clásico</span></Bill>
      <Bill x={250} y={190} z={60}><span className="zt">ETF</span></Bill>
      <Bill x={-250} y={0} z={130} opacity={ease(prog(t, f, 0.5))}><span className="pt">? $</span></Bill>
      <Bill x={250} y={0} z={130} opacity={ease(prog(t, e - 0.3, 0.5))}><span className="pt y">{es(tick[1], 2)} $</span></Bill>
      <Bill x={250} y={0} z={200} opacity={ease(prog(t, e - 0.3, 0.5))}><span className="tag">{tick[0]}</span></Bill>
    </World>}>
      <Head kick="La diferencia"><h1>Lo que cambia es el <Hi say="precio">precio</Hi></h1></Head>
      <Card say={f} style={{ left: 72, top: 1150, width: 420, padding: "14px 22px" }}>
        <span className="lab">Fondo clásico</span><b>Un precio al día</b>, al cierre{t >= l ? <small>el valor liquidativo</small> : null}
      </Card>
      <Card say={e} tone="amber" style={{ left: 512, top: 1150, width: 418, padding: "14px 22px" }}>
        <span className="lab">ETF</span><b>Precio de mercado</b>, mientras la bolsa está abierta
      </Card>
      <Src>SEC, Investor.gov. Precios del QQQ de hoy cada 5 minutos, hora de España, Yahoo Finance.</Src>
    </Frame>
  );
};
