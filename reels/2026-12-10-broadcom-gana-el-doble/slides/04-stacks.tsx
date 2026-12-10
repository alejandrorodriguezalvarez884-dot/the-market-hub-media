// Years of profit in the price (our calculation): 346.10 / 6.82 = 50.7 at the end of 2025, and
// 327.38 / 11.72 = 27.9 today at 18:07 Madrid; 27.9 / 50.7 = 0.55. Each slab is one year of
// adjusted EPS (Broadcom 8-K; prices, Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Chips, Frame, Ground, Head, Hi, KK, KX, PRICE, Session, Src, Stacks, Tag, World, between, ease, es, glide, prog, years } from "./look/pila";

export default () => {
  const t = useSeconds();
  const a = useSay("cincuenta"), b = useSay("veintiocho"), half = useSay("mitad");
  const fa = prog(t, 1.2, Math.max(1, a - 1.0)), fb = prog(t, a + 0.6, Math.max(1, b - a - 0.4));
  const cam = between({ rx: 70, rz: -30, x: 595, y: 0, z: -700, oy: 420 }, { rx: 64, rz: -40, x: 595, y: 0, z: -900, oy: 470 }, glide(prog(t, 0, 12)));
  return (
    <Frame world={<World cam={cam}><Ground><Session opacity={0.3} /><Chips opacity={0.35} /><Stacks fill={[fa, fb]} ghost={1} /></Ground>
      <Tag x={KX[0]} z={PRICE[0] * KK + 24} opacity={ease(prog(t, a - 0.2, 0.6))}>{es(years(0) * fa, 1)} años<small>31 dic 2025</small></Tag>
      <Tag x={KX[1]} z={PRICE[1] * KK + 24} tone="grn" opacity={ease(prog(t, b - 0.2, 0.6))}>{es(years(1) * fb, 1)} años<small>hoy</small></Tag></World>}>
      <Head kick="Años de beneficio en el precio"><h1>De 51 años <Hi say="veintiocho" tone="up">a 28</Hi></h1></Head>
      <Card say={half} tone="key" style={{ left: 72, top: 1150, width: 860 }}>
        <span className="serif" style={{ fontSize: 40, lineHeight: 1.2 }}>Gana casi el doble, y cada dólar de beneficio se paga a <b>poco más de la mitad</b>.</span>
      </Card>
      <Src>Cálculo nuestro: precio entre el BPA ajustado del último año fiscal (346,10 / 6,82 y 327,38 / 11,72). Broadcom (SEC); Yahoo Finance.</Src>
    </Frame>
  );
};
