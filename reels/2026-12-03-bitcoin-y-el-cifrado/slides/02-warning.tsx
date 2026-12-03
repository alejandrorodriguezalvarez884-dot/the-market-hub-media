// What happened: on Wednesday 2 Dec the NSA told the operators of the most sensitive government systems to
// "immediately accelerate" the switch to quantum-proof encryption, after AI companies privately disclosed
// "recent discoveries" (Yahoo Finance, 3 Dec 2026). The camera moves along the bank doors to the vault.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Hall3D, Head, Hi, Src, World, between, glide, prog } from "./look/boveda";

export default () => {
  const t = useSeconds();
  const ai = useSay("inteligencia");
  const cam = between({ rx: 66, rz: -10, x: -700, y: 140, z: -760, oy: 160 }, { rx: 64, rz: -24, x: -120, y: 0, z: -820, oy: 160 }, glide(prog(t, 0, 13)));
  return (
    <Frame world={<World cam={cam}><Hall3D towers={0.25} labels={false} /></World>}>
      <Head kick="El aviso · miércoles 2"><h1 className="mid">La NSA pide <Hi say="acelerar" tone="amber">cambiar el cifrado ya</Hi></h1></Head>
      <Card say="acelerar" tone="key" style={{ left: 72, top: 1060, width: 860 }}>
        <span className="lab">Agencia de Seguridad Nacional de EE. UU.</span>
        <span className="serif">Pasar <b>de inmediato</b> a un cifrado a prueba de <b>ordenadores cuánticos</b>.</span>
      </Card>
      <Card say={ai} tone="amber" style={{ left: 72, top: 1270, width: 860 }}>
        <span className="serif" style={{ color: "#f3f6fb" }}>Empresas de IA le contaron «hallazgos recientes» sobre parte del cifrado de hoy.</span>
      </Card>
    </Frame>
  );
};
