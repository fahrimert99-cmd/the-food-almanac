// Sahne 53 — zayıf bağışıklık: ilaç şişeleri ve stetoskop etiketi, sonunda üstte sonuç başlığı.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = s.cumleler[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "medicine")} capa={[470, 620]} konum={[330, 400]} metin="ILLNESS OR MEDICINE" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(0, "doctor")} capa={[840, 560]} konum={[1150, 360]} metin="ASK YOUR DOCTOR" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(0, "pharmacist")} capa={[900, 725]} konum={[1220, 870]} metin="OR PHARMACIST" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "immune system")} bitis={son} metin="WEAKENED IMMUNE SYSTEM?" x={960} y={135} boyut={80} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "Throwing")} metin="DOUBTFUL FOOD?" x={940} y={135} boyut={80} renk={RENK.lacivert} hiza="sag" />
      <Baslik t={t} bas={K(1, "away")} metin="THROW IT AWAY" x={985} y={135} boyut={80} renk={RENK.mercan} />
    </>
  );
};

export default S53;
