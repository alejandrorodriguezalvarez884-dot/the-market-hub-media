// What would change the view: today the Nasdaq 100 falls 2.1 % and Nvidia 5.0 % at 18:06 Madrid
// (27,325.97 from 27,897.92; 134.31 $ from 141.44 $; Yahoo Finance); and the other 18 sessions also rose, +22.1 %.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Banner, Card, Frame, Ground, Head, Hi, Logo, Pillars, Rail, Sign, Src, Stacks, Tag, Tiles, World, between, clamp, cx, cz, ease, glide, prog, DAYS, MSCI_I, NDX_I, MON_I, NOW_I } from "./look/calendario";

export default () => {
  const t = useSeconds();
  const ndx = useSay("Nasdaq"), nv = useSay("Nvidia"), ent = useSay("también");
  const cam = between({ rx: 70, rz: -26, x: 900, y: 60, z: -700, oy: 320 }, { rx: 66, rz: -20, x: 600, y: 60, z: -1150, oy: 320 }, glide(prog(t, 0, 16)));
  return (
    <Frame world={<World cam={cam}><Ground><Tiles lit={0.5} /><Pillars /><Stacks opacity={0.8} /></Ground>
      <Tag x={cx(NOW_I)} z={cz(DAYS[NOW_I][1]) + 24} tone="red">−7,7 %<small>Anthropic hoy</small></Tag></World>}>
      <Head kick="Lo que me haría cambiar de idea" tone="down"><h1 className="mid">Hoy cae <Hi say="sector" tone="down">todo el sector</Hi></h1></Head>
      <Card say={ndx} tone="down" style={{ left: 72, top: 1080, width: 440 }}>
        <span className="lab">Nasdaq 100 hoy</span>
        <span className="num sm">−2,1 %</span>
      </Card>
      <Card say={nv} tone="down" style={{ left: 540, top: 1080, width: 440 }}>
        <span className="lab"><Logo name="nvidia" h={40} /> &nbsp;Nvidia hoy</span>
        <span className="num sm">−5,0 %</span>
      </Card>
      <Card say={ent} tone="ice" style={{ left: 72, top: 1290, width: 860, padding: "14px 24px" }}>
        <span className="lab" style={{ margin: 0 }}>Y las otras 18 sesiones también subieron: +22,1 %</span>
      </Card>
      <Src style={{ top: 1400 }}>A las 18:06 de España. Yahoo Finance.</Src>
    </Frame>
  );
};
