// The recap over the crate, three lines that come in with the voice.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { ANT, Card, Frame, Head, Hi, Hundred, World, between, glide, prog } from "./look/cesta";

export default () => {
  const t = useSeconds();
  const a = useSay("ETF"), b = useSay("fondo clásico"), c = useSay("indexado");
  const cam = between({ rx: 56, rz: -10, x: 0, y: 0, z: -240, oy: 210 }, { rx: 64, rz: -30, x: 0, y: 0, z: -220, oy: 190 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Hundred special={{ 45: { color: ANT, logo: "anthropic" } }} /></World>}>
      <Head kick="Repaso"><h1 className="mid">Dos cestas, <Hi say="lista">una lista</Hi></h1></Head>
      <Card say={a} style={{ left: 72, right: 150, top: 1080, padding: "12px 26px" }}>
        <div className="line"><span>ETF</span><b>cotiza como una acción</b></div>
        {t >= b && <div className="line"><span>Fondo clásico</span><b>un precio al día</b></div>}
        {t >= c && <div className="line"><span>Indexado</span><b className="y">copia una lista</b></div>}
      </Card>
    </Frame>
  );
};
