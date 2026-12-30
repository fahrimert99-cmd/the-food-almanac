// Sahne 55 — pratik öneri: sade kap ve sandalyeden kalkmak.
import React from "react";
import { Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [40, 0, 1860], [120, 20, 1740])}>
      <Etiket t={t} bas={K(0, "plain")} capa={[740, 310]} konum={[420, 130]} metin="PLAIN" renk={RENK.yesil} boyut={36} />
      <Etiket t={t} bas={K(0, "lower sodium")} capa={[860, 300]} konum={[990, 110]} metin="LOWER SODIUM" renk={RENK.altin} boyut={36} />
      <Etiket t={t} bas={K(0, "enjoy")} capa={[640, 420]} konum={[420, 660]} metin="ENJOY ANY TIME" renk={RENK.yesil} boyut={34} />
      <Etiket t={t} bas={K(0, "stand up")} capa={[1210, 640]} konum={[1610, 480]} metin="STAND UP ↑" renk={RENK.mercan} boyut={38} />
      <Etiket t={t} bas={K(0, "few extra")} capa={[1330, 680]} konum={[1610, 780]} metin="A FEW EXTRA TIMES" renk={RENK.altin} boyut={32} />
    </Kamera>
  );
};

export default S55;
