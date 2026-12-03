// The machine does not exist yet: "None exists yet" (Yahoo Finance, 3 Dec 2026); Anthropic, on Monday, said
// its theoretical attack "do[es] not have practical, real-world consequences for today's security systems".
// The camera comes close to the vault door, whose wheel turns a little.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Hall3D, Head, Hi, Logo, Src, World, between, glide, prog } from "./look/boveda";

export default () => {
  const t = useSeconds();
  const ant = useSay("Anthropic");
  const cam = between({ rx: 62, rz: -14, x: 300, y: -60, z: -500, oy: 220 }, { rx: 58, rz: -22, x: 310, y: -100, z: -380, oy: 240 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Hall3D towers={0.3} labels={false} turn={glide(prog(t, 0, 10)) * 0.4} /></World>}>
      <Head kick="La máquina"><h1>Un ordenador que <Hi tone="amber">aún no existe</Hi></h1></Head>
      <Card tone="amber" style={{ left: 72, top: 1050, width: 860 }}>
        <span className="lab">Ordenadores cuánticos capaces de romper este cifrado</span>
        <span className="num sm">Ninguno, todavía</span>
      </Card>
      <Card say={ant} tone="key" style={{ left: 72, top: 1240, width: 860 }}>
        <span className="lab"><Logo name="anthropic" h={34} style={{ marginRight: 10, padding: 4 }} />Anthropic, el lunes, sobre su posible ataque</span>
        <span className="serif">«No tiene consecuencias <b>prácticas</b> para la seguridad de hoy».</span>
      </Card>
      <Src style={{ top: 1420 }}>Yahoo Finance, 3 de diciembre.</Src>
    </Frame>
  );
};
