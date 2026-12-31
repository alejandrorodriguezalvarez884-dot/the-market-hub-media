// Against: 2023 to 2025, S&P 500 3.839,50 → 6.845,50 (+78,3 %) and RSP 141,25 → 191,56 $ (+35,6 %), prices
// without dividends; and since its highest close (223,33 $, 4 Nov) RSP −4,7 %, with the 10-year yield
// from 4,894 % to 5,179 % (Yahoo Finance). Two towers for the three years, then the green lane's fall lit.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, DAYS, DayTag, Dust, Frame, GRN, AMB, RED, ICEC, VIO, Track, Head, Hi, Posts, Sign, Src, Tag, Tower, Logo, Num, World, between, clamp, dx, ease, glide, hp, idx, mix, prog, N, OCT6, TK, TX, YA, YB } from "./look/pista";

export default () => {
  const t = useSeconds();
  const sp = useSay("setenta"), rs = useSay("treinta"), nov = useSay("noviembre");
  const cam = between({ rx: 62, rz: -14, x: 1880, y: -60, z: -900, oy: 190 }, { rx: 64, rz: -34, x: 1150, y: -80, z: -900, oy: 200 }, glide(prog(t, nov - 0.5, 2)));
  const K2 = 6;
  return (
    <Frame world={<><World cam={cam}><Track><Posts from={idx("2026-11-04")} dim={ease(prog(t, nov, 0.6))} a={mix(1, 0.3, ease(prog(t, nov, 0.6)))} />
      <Tower x={TX - 60} pct={78.3 * K2 / TK} grow={prog(t, sp, 1.2)} c={AMB} />
      <Tower x={TX - 240} pct={35.6 * K2 / TK} grow={prog(t, rs, 1)} c={GRN} /></Track>
      <Tag x={TX + 5} y={-25} z={78.3 * K2 * ease(prog(t, sp, 1.2)) + 24} tone="amb" small opacity={ease(prog(t, sp + 0.5, 0.4))}>+78,3 %<small>S&amp;P 500</small></Tag>
      <Tag x={TX - 175} y={-25} z={35.6 * K2 * ease(prog(t, rs, 1)) + 24} tone="grn" small opacity={ease(prog(t, rs + 0.5, 0.4))}>+35,6 %<small>la media</small></Tag>
      <DayTag date="2026-11-04" on="b" tone="grn" small opacity={ease(prog(t, nov, 0.5))}>4 nov</DayTag></World><Dust n={30} /></>}>
      <Head kick="Lo que nos contradice" tone="down"><h1>Tres años <Hi say="contrario" tone="down">al revés</Hi></h1></Head>
      <Card say={sp} style={{ left: 72, top: 1060, width: 900, padding: "14px 26px" }}>
        <div className="line"><span>2023 a 2025, S&amp;P 500</span><b className="up">+78,3 %</b></div>
        <div className="line"><span>2023 a 2025, la empresa media</span><b className="up">{t >= rs ? "+35,6 %" : "…"}</b></div>
      </Card>
      <Card say={nov} tone="down" style={{ left: 72, top: 1230, width: 900, padding: "12px 26px" }}>
        <div className="line"><span>RSP desde el 4 nov · bono a 10 años 5,18 %</span><b className="down">−4,7 %</b></div>
      </Card>
      <Src>Precios sin dividendos. S&amp;P 500 y RSP, del 30-dic-2022 al 31-dic-2025 y desde el 4 de noviembre; bono, 4,89 % → 5,18 %. Yahoo Finance.</Src>
    </Frame>
  );
};
