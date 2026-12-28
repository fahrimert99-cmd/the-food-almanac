// Sahne 41 — terazi: az doz / fazla doz; sağda başlık ve nabız çizgisi.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Düzensiz aralıklı şematik nabız (veri değil)
const NABIZ = "M1210 700 h50 l15 -20 l14 110 l18 -190 l18 120 l12 -20 h40 l14 -80 l16 130 l14 -50 h130 l14 -100 l18 160 l15 -60 h25 l14 -90 l16 120 l12 -30 h90";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const p = eout(ilerle(t, K(2, "irregular heartbeat"), 2.6));
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 0, 1800])}>
        <Etiket t={t} bas={K(1, "Too little")} capa={[320, 660]} konum={[330, 190]} metin="TOO LITTLE" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "Too much")} capa={[940, 630]} konum={[1010, 190]} metin="TOO MUCH" renk={RENK.mercan} />
      </Kamera>
      {s.meta.baslik && <BaslikBlok t={t} bas={K(0, "small changes")} satirlar={s.meta.baslik.satirlar} x={1840} y={220} boyut={110} hiza="sag" />}
      <Not t={t} bas={K(0, "older adults")} bitis={c[1].bas - 0.1} metin="Especially for older adults" x={1840} y={420} hiza="sag" boyut={40} />
      <Not t={t} bas={K(1, "undertreated")} bitis={c[2].bas - 0.1} metin="Too little: undertreated" x={1840} y={420} hiza="sag" boyut={44} agirlik={800} />
      <Not t={t} bas={K(2, "irregular heartbeat")} metin="Irregular heartbeat" x={1840} y={420} hiza="sag" boyut={44} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {p > 0 && <path d={NABIZ} fill="none" stroke={RENK.mercan} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"
          pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />}
      </svg>
      <Not t={t} bas={K(2, "atrial fibrillation")} metin="ATRIAL FIBRILLATION" x={1840} y={840} hiza="sag" boyut={48} renk={RENK.mercan} agirlik={800} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S41;
