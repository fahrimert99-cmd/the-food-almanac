// Sahne 30 — sürpriz: kalsiyum kemikte kalıyor.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, Not, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFlood = K(1, "flood"), tLab = K(2, "In the lab"), tHeld = K(2, "held");
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [20, 20, 1860], [30, 50, 1760])}>
        {/* beklenen: kalsiyum suya akar */}
        <Parcaciklar t={t} bas={tFlood} kaynak={[800, 390]} hedef={[680, 640]} adet={16} omur={1.3} kavis={-130} tohum="ca" />
        <Etiket t={t} bas={K(1, "bones")} bitis={tLab} capa={[560, 440]} konum={[1180, 440]} metin="BONES" renk={RENK.altin} />
        <Etiket t={t} bas={tHeld} capa={[815, 385]} konum={[1180, 200]} metin="MINERALS HELD" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={tHeld + 0.25} capa={[365, 670]} konum={[1180, 780]} metin="INSIDE THE BONE" renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Here")} bitis={K(1, "You might")} metin="THE SURPRISE" x={1450} y={450} boyut={84} renk={RENK.altin} hiza="orta" />
      <Not t={t} bas={tFlood} bitis={tLab} metin="Expected: a flood of calcium?" x={1500} y={600} hiza="orta" boyut={36} genislik={640} />
      <BaslikBlok t={t} bas={tLab} satirlar={s.meta.baslik?.satirlar ?? []} x={1860} y={450} boyut={92} hiza="sag" />
    </>
  );
};

export default S30;
