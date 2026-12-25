// Sahne 39 — kabak çekirdeği: bir avuç ≈ 1 ons (28 g), yulaf/yoğurt/salataya serpin.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 50, 1780])}>
        {/* arkadaki bozuk yeşil yığın örtülür; kâse ağzının dışı kâğıt rengi */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <mask id="m39">
              <rect x={0} y={0} width={1920} height={1080} fill="#fff" />
              <ellipse cx={412} cy={595} rx={231} ry={128} fill="#000" />
              <rect x={181} y={595} width={462} height={120} fill="#000" />
            </mask>
          </defs>
          <rect x={50} y={340} width={455} height={305} fill="#F7F6EC" mask="url(#m39)" />
        </svg>
        <Etiket t={t} bas={K(0, "pumpkin seeds")} capa={[400, 570]} konum={[300, 270]} metin="PUMPKIN SEEDS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "oatmeal")} capa={[300, 680]} konum={[220, 900]} metin="OATMEAL" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "yogurt")} capa={[760, 340]} konum={[830, 170]} metin="YOGURT" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "handful")} metin={b.satirlar.join(" ")} x={1500} y={240} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "ounce")} metin="a small handful ≈ 1 ounce" x={1500} y={310} boyut={38} hiza="orta" genislik={700} />
      <VurguRozet t={t} bas={K(0, "28")} vurgu="≈ 28 G" not="about one ounce" x={1500} y={400} genislik={420} />
      <VurguRozet t={t} bas={K(0, "28") + 0.6} vurgu={b.vurgu!} not={b.not} x={1500} y={620} genislik={420} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "salad")} metin="or on a salad" x={1500} y={850} boyut={40} hiza="orta" genislik={600} agirlik={800} />
    </>
  );
};

export default S39;
