// Sahne 32 — evcil kuşlar dumana çok duyarlı; mutfaktan uzak tut.
import React from "react";
import { BaslikBlok, Baslik, Etiket, Kamera, Not, RENK, SP, kagit, kameraYolu, kelimeZamani, eout, ilerle } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUzak = K(2, "Keep them out");
  const cizgi = eout(ilerle(t, K(1, "sudden death") - 0.2, 0.7));
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1800])}>
        {/* görselin sağındaki sahte imzayı örten yama */}
        <div style={{ position: "absolute", left: 1134, top: 500, width: 30, height: 130,
          background: `radial-gradient(ellipse 60% 60% at 50% 50%, ${kagit(0.9)} 65%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(0, "pet bird")} capa={[600, 520]} konum={[820, 250]} metin="PET BIRD" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "kitchen") - 0.1} capa={[1040, 490]} konum={[950, 860]} metin="KITCHEN" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "pet bird")} satirlar={s.meta.baslik?.satirlar ?? []} x={1300} y={200} boyut={120} />
      <Not t={t} bas={K(1, "extremely sensitive")} metin={s.meta.baslik?.not ?? ""} x={1304} y={280} genislik={520} boyut={40} />
      <div style={{ position: "absolute", left: 1304, top: 440, height: 6, width: 220 * cizgi, background: RENK.mercan }} />
      <Baslik t={t} bas={K(1, "sudden death")} metin="SUDDEN DEATH" x={1300} y={520} boyut={80} renk={RENK.mercan} />
      <Not t={t} bas={K(1, "first sign") - 0.3} metin="can be the first sign" x={1304} y={578} boyut={36} agirlik={800} />
      <Baslik t={t} bas={tUzak} metin="KEEP THEM OUT" x={1300} y={760} boyut={78} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tUzak + 0.25} metin="OF THE KITCHEN" x={1300} y={852} boyut={78} renk={RENK.koyuYesil} />
    </>
  );
};

export default S32;
