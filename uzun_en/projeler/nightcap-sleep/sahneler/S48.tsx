// Sahne 48
import React from "react";
import { Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])}>
        <Etiket t={t} bas={K(1, "dim light")} bitis={K(2, "This")} capa={[1150, 240]} konum={[1660, 190]} metin="DIM LIGHT" renk={RENK.altin} />
      </Kamera>
      <VurguRozet t={t} bas={K(1, "twenty")} vurgu="~20 MIN" not="lying awake" x={230} y={300} genislik={380} boyut={96} />
      <Liste t={t} x={1500} y={420} aralik={110} boyut={31} genislik={420} ogeler={[
        { bas: K(1, "get up"), metin: "Get up", renk: RENK.lacivert },
        { bas: K(1, "do something"), metin: "Do something calm", renk: RENK.lacivert },
        { bas: K(1, "return"), metin: "Back when sleepy", renk: RENK.lacivert },
      ]} />
      <VurguRozet t={t} bas={K(2, "brain link")} vurgu="BED = SLEEP" not="helps your brain link them" x={230} y={640} genislik={380} boyut={60} renk={RENK.koyuYesil} />
    </>
  );
};

export default S48;
