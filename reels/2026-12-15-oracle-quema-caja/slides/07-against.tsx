// What would prove it wrong: Oracle expects free cash flow of about −5,000 M$ in the second half of
// fiscal 2027, positive in the second half of fiscal 2028 and over 30,000 M$ in fiscal 2029; capex
// of 90,000 to 95,000 M$ in fiscal 2027 (results of 14 Dec 2026).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Contracts, Frame, Ground, Head, Hi, Logo, Site, Src, Tag, World, Year, between, ease, es, glide, prog, yx, yz, YEAR, PEAK_I, PEAK, PREV, NOW, CX, CK, RPO, REV, BX, SLAB, CAPEX, OCF, DEBT, SHARES, Sign } from "./look/obra";

export default () => {
  const t = useSeconds();
  const prom = useSay("promete"), sin = useSay("pedir");
  const cam = between({ rx: 62, rz: -30, x: 1100, y: 0, z: -1000, oy: 460 }, { rx: 66, rz: -44, x: 1100, y: 0, z: -900, oy: 440 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground><Year opacity={0.2} /><Contracts opacity={0.3} /><Site gap={1} /></Ground></World>}>
      <Head kick="Lo que me haría cambiar de idea"><h1>Que vuelva <Hi say="caja" tone="up">la caja</Hi></h1></Head>
      <Card say={prom} tone="key" style={{ left: 72, top: 1090, width: 860 }}>
        <span className="lab">Lo que espera Oracle (flujo de caja libre)</span>
        <div className="line"><span>2.ª mitad del año fiscal 2027</span><b className="down">unos −5.000 M$</b></div>
        <div className="line"><span>2.ª mitad del año fiscal 2028</span><b className="up">positivo</b></div>
        <div className="line"><span>Año fiscal 2029</span><b className="up">más de 30.000 M$</b></div>
      </Card>
      <Src>Previsiones de Oracle en sus resultados del 14 de diciembre de 2026; su año fiscal 2028 va de junio de 2027 a mayo de 2028.</Src>
    </Frame>
  );
};
