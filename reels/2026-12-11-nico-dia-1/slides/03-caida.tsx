// What has fallen since the high of 6 Oct 2026, daily closes to 10 Dec: S&P 500 -9.9 %, Nasdaq 100 -16.8 %, Nvidia -47.5 %
// (Yahoo Finance; data/falls.json, worked out from data/series.js).
import React from "react";
import { AMBER, CREAM, Falls, Frame, SKY } from "../../../remotion/src/series/nico/nico";
import falls from "../data/falls.json";

export default () => (
  <Frame day={1} purse={{ worth: "1.000 $", note: "sin invertir" }} lamp={860}>
    <h1 className="mid">Lo que ha caído <span className="y">desde octubre</span></h1>
    <Falls
      style={{ left: 72, top: 636 }} height={580} floor={-50} from="6 oct." to="10 dic."
      series={[
        { name: "S&P 500", pct: falls.GSPC.pct, color: CREAM, say: "quinientos-0.5" },
        { name: "Nasdaq 100", pct: falls.NDX.pct, color: SKY, say: "Nasdaq" },
        { name: "Nvidia", pct: falls.NVDA.pct, color: AMBER, say: "Nvidia" },
      ]}
    />
    <p className="src" style={{ top: 1232 }}>Cierres diarios desde el máximo del 6 de octubre de 2026. Yahoo Finance.</p>
  </Frame>
);
