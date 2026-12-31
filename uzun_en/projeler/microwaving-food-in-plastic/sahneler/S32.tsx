// Sahne 32 — FDA'nın mevcut görüşü: solda başlık bloğu, tabakta etiket.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1790])}>
        <Etiket t={t} bas={K(0, "found in foods")} capa={[1150, 735]} konum={[1660, 640]} metin="LEVELS IN FOODS" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "current position")} metin="FDA'S CURRENT POSITION" x={64} y={170} boyut={28} renk={RENK.altin} font="inter" aralik={4} />
      <Baslik t={t} bas={K(0, "evidence")} metin="EVIDENCE DOES" x={60} y={262} boyut={86} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "not show")} metin="NOT SHOW" x={60} y={362} boyut={86} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "pose a risk")} metin="A HEALTH RISK" x={60} y={462} boyut={86} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "these particles")} metin="from these particles" x={64} y={522} boyut={32} />
    </>
  );
};

export default S32;
