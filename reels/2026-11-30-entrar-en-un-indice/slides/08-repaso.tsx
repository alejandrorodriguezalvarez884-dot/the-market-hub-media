// Recap, over the example photo with the newcomer in and the crates on it.
import React from "react";
import { useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, NEW_X, Photo, World, between, glide, prog } from "./look/foto";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 64, rz: -36, x: NEW_X, y: 60, z: -820, oy: 140 }, { rx: 62, rz: -24, x: 0, y: 0, z: -920, oy: 140 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground /><Photo join={1} crates={1} dimOld={0.6} /></World>}>
      <Head kick="Repaso"><h1 className="mid">Compran <Hi say="lista">por la lista</Hi></h1></Head>
      <Card say="repaso" tone="key" style={{ left: 72, top: 1080, width: 858, padding: "14px 26px" }}>
        <div className="line"><span>Un índice</span><b>una lista, con pesos</b></div>
        <div className="line"><span>Los fondos que la copian</span><b>compran al que entra</b></div>
        <div className="line"><span>Cuándo</span><b className="y">al cierre</b></div>
      </Card>
    </Frame>
  );
};
