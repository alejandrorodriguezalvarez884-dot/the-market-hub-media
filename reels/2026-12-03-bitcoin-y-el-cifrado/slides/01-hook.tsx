// Hook: bitcoin −8.4 % (53,912 $) and Cloudflare +17.3 % at 18:06 Madrid on 3 Dec 2026, against the last
// daily close (Yahoo Finance, data/series.js). Readable without sound from frame 0: the headline, both
// figures and the hall with today's towers are there from the start.
import React from "react";
import { useSeconds } from "@mh/kit";
import { Card, Frame, Hall3D, Head, Hi, Logo, Src, World, between, glide, prog } from "./look/boveda";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 70, rz: -18, x: -420, y: 140, z: -900, oy: 160 }, { rx: 68, rz: -28, x: -340, y: 100, z: -820, oy: 160 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Hall3D banks={0.6} labels={false} /></World>}>
      <Head kick="Bitcoin · jueves 3 de diciembre" tone="amber"><h1>Bitcoin teme una máquina <Hi tone="amber">que no existe</Hi></h1></Head>
      <Card tone="down" style={{ left: 72, top: 1150, width: 420 }}>
        <span className="lab">Bitcoin</span>
        <span className="num sm">−8,4 %</span>
        <small>53.912 $ · 18:06</small>
      </Card>
      <Card tone="up" style={{ left: 520, top: 1150, width: 420 }}>
        <span className="lab"><Logo name="cloudflare" h={34} style={{ marginRight: 10, padding: 4 }} />Cloudflare</span>
        <span className="num sm">+17,3 %</span>
        <small>387,09 $ · 18:06</small>
      </Card>
      <Src style={{ top: 1345 }}>Frente al último cierre, hora de España. Yahoo Finance.</Src>
    </Frame>
  );
};
