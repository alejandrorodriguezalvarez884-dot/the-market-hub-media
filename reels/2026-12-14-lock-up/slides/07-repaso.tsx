// Recap over the whole dam: all four of Anthropic's gates open and the channel as it would be on 2 Feb if every share
// were released (2,530 M, FinanceFeeds, 13 Dec).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { AntWorld, ANT, Card, Frame, Head, Hi, World, between, glide, prog } from "./look/presa";

export default () => {
  const t = useSeconds();
  const ac = useSay("acabar");
  const cam = between({ rx: 52, rz: -8, x: 0, y: -40, z: -1550, oy: -80 }, { rx: 56, rz: 12, x: 0, y: 0, z: -1450, oy: -80 }, glide(prog(t, 0, 9)));
  const all = ANT.tranches.reduce((a, b) => a + b, 0);
  const go = glide(prog(t, ac, 2.4));
  return (
    <Frame world={<World cam={cam}><AntWorld rel={ANT.tranches[0] + (all - ANT.tranches[0]) * go} open={[1, go, go, go]} fresh={1} /></World>}>
      <Head kick="Repaso"><h1 className="mid">Una <Hi say="promesa">promesa</Hi> con fecha de fin</h1></Head>
      <Card say={ac} tone="key" style={{ left: 72, top: 1180, width: 858, padding: "16px 22px" }}>
        <b style={{ fontSize: 36 }}>Al acabar, más acciones pueden salir al mercado</b>
        <small style={{ color: "#b3a993" }}>Anthropic, si se abren las cuatro: de 1.220 M a 2.530 M el 2 de febrero</small>
      </Card>
    </Frame>
  );
};
