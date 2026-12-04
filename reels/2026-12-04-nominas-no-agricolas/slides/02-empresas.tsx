// The establishment survey: about 119,000 businesses and government agencies, about 622,000 worksites, asked how many
// people are on their payrolls; farm jobs are left out (BLS, technical note of the Employment Situation).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Frame, Ground, Head, Hi, Houses, Offices, OX, HX, Src, World, between, glide, prog } from "./look/barrio";

export default () => {
  const t = useSeconds();
  const primera = useSay("primera");
  const cam = between({ rx: 60, rz: -24, x: 0, y: 0, z: -1300, oy: 40 }, { rx: 58, rz: -34, x: OX, y: 0, z: -820, oy: 80 }, glide(prog(t, primera - 0.6, 2.4)));
  return (
    <Frame world={<World cam={cam}><Ground />
      <Offices lit={prog(t, primera, 3)} /><Houses dim={1} />
      <Bill x={OX} y={-150} z={430}><span className="zt amb">Empresas</span></Bill>
      <Bill x={HX} y={-150} z={150}><span className="zt soft">Hogares</span></Bill>
    </World>}>
      <Head kick="Encuesta 1 · las empresas"><h1 className="mid">Cuánta gente hay en <Hi say="nómina">nómina</Hi></h1></Head>
      <Card say="ciento" style={{ left: 72, top: 1090, width: 440, padding: "16px 22px" }}>
        <span className="lab">Preguntan a</span><span className="num sm">119.000</span>
        <small>empresas y organismos públicos, unos 622.000 centros de trabajo</small>
      </Card>
      <Card say="agrícolas" tone="key" style={{ left: 532, top: 1090, width: 398, padding: "16px 22px" }}>
        <span className="lab">Sin el campo</span><b style={{ fontSize: 40, lineHeight: 1.1 }}>Nóminas <span className="y">no agrícolas</span></b>
      </Card>
      <Src>BLS, nota técnica del informe de empleo de EE. UU. (Employment Situation), noviembre de 2026.</Src>
    </Frame>
  );
};
