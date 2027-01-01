// Sahne 17 — bağlantı kalçada var, omurgada yok.
import React from "react";
import { Etiket, Ikon, Kamera, BaslikBlok, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tUc = K(0, "three"), tOmur = K(1, "spine"), tYok = K(1, "did not");
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={tOmur} capa={[400, 520]} konum={[960, 520]} metin="SPINE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "hip")} satirlar={[b.satirlar[0]]} x={1160} y={230} boyut={110} renkler={[RENK.koyuYesil]} />
      {[0, 1, 2].map((i) => <Ikon key={i} t={t} bas={tUc + i * 0.18} ad="onay" x={1210 + i * 130} y={380} />)}
      <Not t={t} bas={tUc + 0.4} metin="Link at all three hip sites" x={1160} y={450} boyut={36} />
      <BaslikBlok t={t} bas={tYok} satirlar={[b.satirlar[1]]} x={1160} y={640} boyut={110} renkler={[RENK.mercan]} />
      <Ikon t={t} bas={tOmur} ad="carpi" x={1210} y={790} zemin={RENK.mercan} />
      <Not t={t} bas={K(1, "often")} metin="Often left out" x={1290} y={768} boyut={36} />
    </>
  );
};

export default S17;
