// The hook: Nvidia closed 2026 at 134.85 $; without its two splits (4 x 10 = 40) each share would cost 5,394 $ (Yahoo Finance).
// The pizza stands from frame 0, already cut into 40 slices, with the logo and both figures in.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Board, Card, Frame, Head, Hi, Logo, Pizza, Src, World, between, glide, prog } from "./look/pizza";

export default () => {
  const t = useSeconds();
  const s = useSay("splits");
  const cam = between({ rx: 52, rz: -14, x: 0, y: 0, z: -900, oy: -30 }, { rx: 50, rz: 10, x: 0, y: 0, z: -900, oy: -30 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Board /><Pizza n={40} gap={6} /></World>}>
      <Head kick="El split · Nvidia"><h1>Sin splits, <Hi>5.394 $</Hi> por acción</h1></Head>
      <Card tone="key" style={{ left: 72, right: 150, top: 1210, padding: "16px 26px" }}>
        <div className="line"><span style={{ display: "flex", alignItems: "center", gap: 14 }}><Logo name="nvidia" h={46} />Cierre de 2026</span><b>134,85 $</b></div>
        <div className="line" style={{ opacity: t >= s - 0.3 ? 1 : 0.25 }}><span>Sin sus dos splits</span><b className="y">5.394 $</b></div>
      </Card>
      <Src style={{ top: 1410 }}>Cierre del 31 dic. 2026; splits de 4 por 1 (2021) y 10 por 1 (2024): 134,85 × 40. Yahoo Finance. Hoy, Año Nuevo, Wall Street no abre.</Src>
    </Frame>
  );
};
