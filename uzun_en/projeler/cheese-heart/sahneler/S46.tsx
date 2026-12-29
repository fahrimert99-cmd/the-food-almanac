// Sahne 46 — porsiyon: 1 ons = 28 g ve etiket kontrol listesi.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [40, 30, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(2, "weighing")} capa={[730, 560]} konum={[850, 270]} metin="YOUR USUAL PORTION" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Portion")} satirlar={s.meta.baslik?.satirlar ?? []} x={1500} y={200} boyut={116} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "28")} bitis={c[2].bas - 0.2} vurgu="28 g" not="one ounce" x={1500} y={470} genislik={360} boyut={130} />
      <Liste t={t} x={1210} y={470} aralik={110} boyut={38} isaret="onay" genislik={660} ogeler={[
        { bas: K(2, "Check the serving"), metin: "Check the serving size" },
        { bas: K(2, "slices vary"), metin: "Slices vary", renk: RENK.altin },
        { bas: K(2, "try weighing"), metin: "Weigh your portion once" },
      ]} />
    </>
  );
};

export default S46;
