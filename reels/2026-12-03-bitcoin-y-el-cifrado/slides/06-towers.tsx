// Today's towers, % against the last close at 18:06 Madrid (Yahoo Finance, data/series.js): Cloudflare +17.3,
// Palo Alto +16.9, CrowdStrike +15.8; bitcoin −8.4, Coinbase −8.0, Strategy −13.2. They rise with the voice.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Hall3D, Head, Hi, Logo, Src, World, between, glide, prog } from "./look/boveda";

export default () => {
  const t = useSeconds();
  const fall = useSay("Caen");
  const cam = between({ rx: 64, rz: -12, x: -560, y: 380, z: -760, oy: 260 }, { rx: 66, rz: -24, x: -400, y: 380, z: -800, oy: 260 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}><Hall3D wall={0.5} vault={0.5} banks={0.4} grow={prog(t, 0.2, 2)} only={t < fall ? [0, 1, 2] : undefined} /></World>}>
      <Head kick="Hoy · 18:06" tone="up"><h1><Hi tone="up">Sube</Hi> la cerradura, <Hi say="Caen" tone="down">cae bitcoin</Hi></h1></Head>
      <Card say="Cloudflare" tone="up" style={{ left: 72, top: 1130, width: 420 }}>
        <div className="line"><span><Logo name="cloudflare" h={36} style={{ padding: 4, marginRight: 10 }} />Cloudflare</span><b className="up">+17,3 %</b></div>
        <div className="line"><span><Logo name="paloalto" h={36} style={{ padding: 4, marginRight: 10 }} />Palo Alto</span><b className="up">+16,9 %</b></div>
      </Card>
      <Card say="Strategy" tone="down" style={{ left: 520, top: 1130, width: 420 }}>
        <div className="line"><span>Strategy</span><b className="down">−13,2 %</b></div>
        <div className="line"><span><Logo name="coinbase" h={36} style={{ padding: 4, marginRight: 10 }} />Coinbase</span><b className="down">−8,0 %</b></div>
      </Card>
      <Src style={{ top: 1345 }}>Frente al último cierre, hora de España. Yahoo Finance. CrowdStrike, +15,8 %.</Src>
    </Frame>
  );
};
