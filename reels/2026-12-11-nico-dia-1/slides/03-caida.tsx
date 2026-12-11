// What has fallen since the high of 6 Oct 2026, daily closes to 10 Dec: S&P 500 -9.9 %, Nasdaq 100 -16.8 %, Nvidia -47.5 %
// (Yahoo Finance; data/falls.json, worked out from data/series.js).
import React from "react";
import { AMBER, CREAM, Falls, Frame, SKY } from "../../../remotion/src/series/nico/nico";
import falls from "../data/falls.json";

export default () => (
  <Frame day={1} purse={{ worth: "1.000 €", note: "sin invertir" }} mood="wow" title={<>El cuñado <span className="y">no mentía</span></>} src="Cierres diarios desde el máximo del 6 de octubre de 2026. Yahoo Finance.">
    <Falls
      style={{ left: 0, top: 0 }} width={850} height={362} floor={-50} from="6 oct." to="10 dic."
      series={[
        { name: "S&P 500", pct: falls.GSPC.pct, color: CREAM, say: "quinientos-0.5" },
        { name: "Nasdaq 100", pct: falls.NDX.pct, color: SKY, say: "Nasdaq" },
        { name: "Nvidia", pct: falls.NVDA.pct, color: AMBER, say: "Nvidia" },
      ]}
    />
  </Frame>
);
