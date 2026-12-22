// From its first close (97.17 $, 19 Nov) to Friday's (155.07 $): +59.6 %. The two index days together
// (1.1586 × 1.1278) +30.7 %; the other 18 sessions together +22.1 %. Computed here from Yahoo Finance closes.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Banner, Card, Frame, Ground, Head, Hi, Logo, Pillars, Rail, Sign, Src, Stacks, Tag, Tiles, World, between, clamp, cx, cz, ease, glide, prog, DAYS, MSCI_I, NDX_I, MON_I, NOW_I } from "./look/calendario";

export default () => {
  const t = useSeconds();
  const two = useSay("treinta"), rest = useSay("veintidós");
  const cam = between({ rx: 68, rz: -20, x: 900, y: 60, z: -900, oy: 340 }, { rx: 66, rz: -30, x: 1500, y: 60, z: -800, oy: 340 }, glide(prog(t, 0, 7)));
  return (
    <Frame world={<World cam={cam}><Ground><Tiles lit={1} opacity={0.7} /><Pillars dim={1} /><Stacks grow={prog(t, two - 0.5, 1.2)} second={prog(t, rest - 0.5, 1.2)} /></Ground></World>}>
      <Head kick="Del 19 de noviembre al viernes"><h1>Dos días pesan <Hi say="treinta" tone="amber">más que dieciocho</Hi></h1></Head>
      <Card say={two} tone="amber" style={{ left: 72, top: 1090, width: 440 }}>
        <span className="lab">Los 2 días de índices</span>
        <span className="num sm">+30,7 %</span>
      </Card>
      <Card say={rest} tone="ice" style={{ left: 540, top: 1090, width: 440 }}>
        <span className="lab">Las otras 18 sesiones</span>
        <span className="num sm">+22,1 %</span>
      </Card>
      <Src>Subidas encadenadas, calculadas aquí con los cierres de Yahoo Finance: de 97,17 $ a 155,07 $, +59,6 % en total.</Src>
    </Frame>
  );
};
