// The example anyone can picture, with no figures: a petrol station and a taxi driver, when fuel gets cheaper.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Barrel, Card, Ej, Frame, Ground, Head, Hi, Sides, World, between, glide, mix, prog } from "./look/barril";

export default () => {
  const t = useSeconds();
  const baja = useSay("baja"), gas = useSay("ingresa"), taxi = useSay("carrera");
  const cam = between({ rx: 66, rz: -30, x: 0, y: 0, z: -1300, oy: 200 }, { rx: 62, rz: 24, x: 0, y: 0, z: -1350, oy: 200 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground /><Sides /><Barrel price={mix(77.39, 66, glide(prog(t, baja, 1.2)))} showVal={false} /></World>}>
      <Head kick="Piensa en esto"><h1 className="mid">Una <Hi say="gasolinera">gasolinera</Hi> y un <Hi say="taxista">taxista</Hi></h1></Head>
      <Card say={gas} style={{ left: 72, top: 1110, width: 420, padding: "16px 22px" }}>
        <Ej /><span className="lab">Gasolinera</span><b style={{ fontSize: 34, color: "#d6402f" }}>▼ Ingresa menos por litro</b>
      </Card>
      <Card say={taxi} style={{ left: 512, top: 1110, width: 418, padding: "16px 22px" }}>
        <Ej /><span className="lab">Taxista</span><b style={{ fontSize: 34, color: "#13a067" }}>▲ Cada carrera cuesta menos</b>
      </Card>
    </Frame>
  );
};
