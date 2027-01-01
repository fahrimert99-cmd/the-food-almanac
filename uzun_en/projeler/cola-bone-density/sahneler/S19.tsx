// Sahne 19 — diğer gazlı içecekler; sorun baloncuklar değil.
import React from "react";
import { Etiket, Kamera, BaslikBlok, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 20, 1860], [0, 50, 1780])}>
        <Etiket t={t} bas={K(0, "Other")} capa={[860, 560]} konum={[1130, 470]} metin="OTHER SOFT DRINKS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "bubbles")} capa={[765, 705]} konum={[1060, 600]} metin="BUBBLES" renk={RENK.altin} />
      </Kamera>
      <Liste t={t} x={1150} y={180} boyut={38} isaret="nokta" genislik={700}
        ogeler={[{ bas: K(0, "no significant"), metin: "No significant link", renk: RENK.yesil }]} />
      <BaslikBlok t={t} bas={K(1, "bubbles")} satirlar={b.satirlar} x={1360} y={860 - 120} boyut={96} />
    </>
  );
};

export default S19;
