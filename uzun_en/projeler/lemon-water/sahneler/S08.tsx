// Sahne 8 — NCCIH: detoks programları için az ve zayıf insan çalışması.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.25;
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 45, 1780])}>
        <Etiket t={t} bas={K(0, "looked at")} bitis={gec} capa={[780, 440]} konum={[330, 400]} metin="A CLOSER LOOK" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "National Center")} bitis={gec} metin="NCCIH" x={120} y={190} boyut={110} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "part of")} bitis={gec} metin="PART OF THE NIH" x={126} y={286} boyut={34} renk={RENK.altin} font="inter" aralik={4} />
      <Baslik t={t} bas={K(0, "detox programs")} bitis={gec} metin="DETOX PROGRAMS" x={640} y={230} boyut={76} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={c[1].bas} metin="WHAT IT FOUND" x={120} y={160} boyut={34} renk={RENK.altin} font="inter" aralik={6} />
      <Liste t={t} x={120} y={215} aralik={92} boyut={44} isaret="nokta" genislik={900} ogeler={[
        { bas: K(1, "only a few"), metin: "ONLY A FEW HUMAN STUDIES", renk: RENK.altin },
        { bas: K(1, "low in quality"), metin: "LOW QUALITY", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S08;
