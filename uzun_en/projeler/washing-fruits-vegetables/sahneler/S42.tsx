// Sahne 42 — USDA 2024: 9.872 örnek, %99+ yasal sınırın altında (tolerans).
import React from "react";
import { BaslikBlok, Kamera, KaynakEtiketi, Not, Baslik, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, sayac, Hap, pop } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik!;
  const b1 = c[1].bas - 0.15;
  const tN = K(0, "9,872");
  const sayi = Math.round(Number(sayac(t, tN, 9872, 1.1))).toLocaleString("en-US");
  const [sc, al] = pop(t, K(2, "tolerances"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 60, 1800])} />
      <Baslik t={t} bas={K(0, "2024")} bitis={b1} metin="USDA TESTING, 2024" x={1510} y={340} boyut={64} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tN} bitis={b1} metin={sayi} x={1510} y={500} boyut={180} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "food samples")} bitis={b1} metin="food samples checked for pesticides" x={1510} y={620} hiza="orta" genislik={640} boyut={32} />
      <BaslikBlok t={t} bas={K(1, "More than")} satirlar={b.satirlar} x={1510} y={260} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "99")} vurgu={b.vurgu!} not={b.not} x={1510} y={350} boyut={150} genislik={500} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "Environmental")} metin="legal limits set by the EPA" x={1510} y={620} hiza="orta" genislik={640} boyut={34} />
      <div style={{ position: "absolute", left: 1510, top: 730, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
        <Hap metin="CALLED “TOLERANCES”" renk={RENK.altin} boyut={32} />
      </div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S42;
