// The example (made-up numbers): a crate of three companies, ten-euro cubes stacked 5, 3 and 2 high. A share of 100 euros
// carries 50, 30 and 20 of each.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Crate, Cube, Ej, Frame, Head, Hi, World, between, cellAt, ease, glide, prog } from "./look/cesta";

const COLS = [{ c: "#3c6fb8", n: 5, w: "cincuenta" }, { c: "#5a8f16", n: 3, w: "treinta" }, { c: "#8a3d86", n: 2, w: "veinte" }];
const CELL = 110, GAP = 18;
export default () => {
  const t = useSeconds();
  const c = useSay("cien");
  const at = [useSay("cincuenta"), useSay("treinta"), useSay("veinte")];
  const cam = between({ rx: 62, rz: -22, x: 120, y: 0, z: -180, oy: 210 }, { rx: 58, rz: 8, x: 120, y: 0, z: -220, oy: 210 }, glide(prog(t, 0, 10)));
  const cubes: React.ReactNode[] = [];
  COLS.forEach((col, i) => {
    const { x, y } = cellAt(0, 0, 3, 1, CELL, GAP, i, 0);
    for (let k = 0; k < col.n; k++) {
      const p = ease(prog(t, 0.2 + i * 0.5 + k * 0.12, 0.7));
      if (p > 0) cubes.push(<Cube key={`${i}-${k}`} x={x} y={y} s={CELL} h={CELL * 0.42} color={col.c} lift={k * CELL * 0.42 + (1 - p) * 200} opacity={p} />);
    }
  });
  const share = ease(prog(t, c - 0.2, 1));
  return (
    <Frame world={<World cam={cam}>
      <Crate n={3} m={1} cell={CELL} gap={GAP} wall={28} />
      {cubes}
      {COLS.map((col, i) => {
        const { x, y } = cellAt(0, 0, 3, 1, CELL, GAP, i, 0);
        return <Bill key={i} x={x + CELL / 2} y={y + CELL / 2} z={16 + col.n * CELL * 0.42 + 24} opacity={ease(prog(t, at[i], 0.5))}><span className="zt" style={{ background: col.c }}>{[50, 30, 20][i]} €</span></Bill>;
      })}
    </World>}>
      <Head kick="Piensa en una cesta"><Ej /><h1>Tres empresas, <Hi say="cien">un trozo</Hi> de cada una</h1></Head>
      <Card say={c} tone="key" style={{ left: 560, top: 860, width: 370, padding: "12px 20px" }}>
        <span className="lab">1 participación · 100 €</span>
        <div style={{ display: "flex", height: 30, borderRadius: 5, overflow: "hidden", marginTop: 6 }}><i style={{ width: "50%", background: COLS[0].c }} /><i style={{ width: "30%", background: COLS[1].c }} /><i style={{ width: "20%", background: COLS[2].c }} /></div>
      </Card>
      <Card say={at[0]} style={{ left: 72, right: 150, top: 1150, padding: "14px 26px" }}>
        <div className="line"><span><i className="dot" style={{ background: COLS[0].c }} />Empresa A</span><b>50 €</b></div>
        {t >= at[1] && <div className="line"><span><i className="dot" style={{ background: COLS[1].c }} />Empresa B</span><b>30 €</b></div>}
        {t >= at[2] && <div className="line"><span><i className="dot" style={{ background: COLS[2].c }} />Empresa C</span><b>20 €</b></div>}
      </Card>
    </Frame>
  );
};
