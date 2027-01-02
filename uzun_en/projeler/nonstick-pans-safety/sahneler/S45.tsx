// Sahne 45 — eğrilmiş taban: sallanır, devrilebilir, tezgâhta test
import React from "react";
import { AbsoluteFill, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kontrol = K(2, "To check");
  return (
    <AbsoluteFill>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [20, 11, 1880], [90, 50, 1760])}>
        <Etiket t={t} bas={K(0, "bottom is warped")} bitis={kontrol} capa={[1050, 720]} konum={[1580, 640]} metin="WARPED BOTTOM" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "rocks on")} bitis={kontrol} capa={[660, 640]} konum={[360, 520]} metin="ROCKS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "heats unevenly")} bitis={K(1, "wobbly")} capa={[900, 745]} konum={[360, 820]} metin="UNEVEN HEAT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "tip and")} bitis={kontrol} capa={[1300, 320]} konum={[1580, 400]} metin="CAN TIP AND BURN" renk={RENK.mercan} />
      </Kamera>
      <Liste t={t} x={70} y={210} aralik={100} boyut={40} genislik={620} ogeler={[
        { bas: K(2, "cold, empty pan"), metin: "COLD, EMPTY PAN" },
        { bas: K(2, "flat counter"), metin: "FLAT COUNTER" },
        { bas: K(2, "press gently"), metin: "PRESS ONE SIDE" },
      ]} />
    </AbsoluteFill>
  );
};
export default S45;
