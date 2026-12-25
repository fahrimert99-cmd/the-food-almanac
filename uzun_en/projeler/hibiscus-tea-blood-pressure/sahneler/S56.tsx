import React from "react";
import { Kamera, Liste, Panel, RENK, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";
import type { SP } from "../kutuphane";

// Kapanış özeti: dört adımlık kontrol listesi, demlik solda görünür kalır
const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ilk = K(0, "check first");
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])} />
      <Panel a={eout(ilerle(t, ilk - 0.4, 0.5))} taraf="sag" genislik={1000} />
      <Liste t={t} x={1130} y={290} aralik={130} boyut={40} genislik={740} isaret="onay" ogeler={[
        { bas: ilk, metin: "On medicine? Check first", renk: RENK.mercan },
        { bas: K(1, "unsweetened"), metin: "Enjoy it unsweetened" },
        { bas: K(1, "watch your own"), metin: "Watch your readings" },
        { bas: K(1, "share them"), metin: "Share with your care team" },
      ]} />
    </>
  );
};
export default S56;
