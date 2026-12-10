// Adjusted diluted EPS: 6.82 $ in FY2025, 11.72 $ in FY2026, +72 % (Broadcom 8-K). The share: 346.10 $
// on 31 Dec 2025, 327.38 $ at 18:07 Madrid today, −5.4 % (Yahoo Finance). The first slab of each
// tower is one year of profit; the glass around it is the price.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Chips, EPS, Frame, Ground, Head, Hi, KK, KX, PRICE, Session, Src, Stacks, Tag, World, between, ease, glide, prog } from "./look/pila";

export default () => {
  const t = useSeconds();
  const eps = useSay("setenta"), share = useSay("acción,");
  const cam = between({ rx: 74, rz: -22, x: -100, y: 0, z: -800, oy: 200 }, { rx: 70, rz: -30, x: 595, y: 0, z: -760, oy: 190 }, glide(prog(t, 0, 4)));
  const b = ease(prog(t, eps - 0.8, 1.2)), gh = ease(prog(t, share - 0.3, 1));
  return (
    <Frame world={<World cam={cam}><Ground><Session opacity={0.35} /><Chips opacity={0.4} /><Stacks fill={[1 / (PRICE[0] / EPS[0]), (b) / (PRICE[1] / EPS[1])]} ghost={gh} /></Ground>
      <Tag x={KX[0]} z={EPS[0] * KK + 24}>6,82 $<small>BPA 2025</small></Tag>
      <Tag x={KX[1]} z={EPS[1] * KK * b + 24} tone="grn" opacity={b}>11,72 $<small>BPA 2026</small></Tag></World>}>
      <Head kick="Un año de Broadcom" tone="up"><h1>Gana <Hi say="setenta" tone="up">un 72 % más</Hi></h1></Head>
      <Card say={eps} tone="up" style={{ left: 72, top: 1150, width: 420 }}>
        <span className="lab">Beneficio por acción</span>
        <span className="num sm">+72 %</span>
        <small>ajustado, año fiscal</small>
      </Card>
      <Card say={share} tone="down" style={{ left: 520, top: 1150, width: 430 }}>
        <span className="lab">La acción en 2026</span>
        <span className="num sm">−5,4 %</span>
        <small>hasta hoy, 18:07</small>
      </Card>
      <Src>BPA diluido ajustado (non-GAAP) del año fiscal, Broadcom (SEC). Precio: Yahoo Finance. El cristal es el precio de la acción.</Src>
    </Frame>
  );
};
