// The split, with made-up numbers: one share of 1,000 euros split in ten is ten shares of 100; still 1,000.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Board, Card, Ej, Frame, Head, Hi, Num, Pizza, World, between, ease, glide, prog, sliceAt } from "./look/pizza";

export default () => {
  const t = useSeconds();
  const d = useSay("diez"), c = useSay("cien"), s = useSay("Sigues");
  const cut = t >= d;
  const gap = cut ? 22 * ease(prog(t, d, 0.7)) : 0;
  const tags = ease(prog(t, c - 0.2, 0.5));
  const cam = between({ rx: 50, rz: 10, x: 0, y: 0, z: -820, oy: -30 }, { rx: 58, rz: -10, x: 0, y: 0, z: -800, oy: -30 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}>
      <Board />
      <Pizza n={cut ? 10 : 1} gap={gap} />
      {!cut && <Bill x={0} y={0} z={90}><span className="sl">1.000 €</span></Bill>}
      {cut && Array.from({ length: 10 }, (_, i) => {
        const [x, y] = sliceAt(i, 10, 400, 0.66, gap);
        return <Bill key={i} x={x} y={y} z={60} opacity={tags}><span className="sl sm">100 €</span></Bill>;
      })}
    </World>}>
      <Head kick="Un split"><h1>Diez de cien <Hi say="mil">siguen siendo mil</Hi></h1></Head>
      <Card say={d} style={{ left: 72, right: 150, top: 1210, padding: "18px 26px" }}>
        <Ej />
        <div className="line"><span>Antes</span><b>1 acción × 1.000 €</b></div>
        <div className="line" style={{ opacity: t >= c - 0.3 ? 1 : 0.25 }}><span>Después</span><b>10 acciones × 100 €</b></div>
        <div className="line" style={{ opacity: t >= s - 0.3 ? 1 : 0.25 }}><span>Tienes</span><b className="y"><Num to={1000} from={0} say={s} takes={0.8} className="" /> €</b></div>
      </Card>
    </Frame>
  );
};
