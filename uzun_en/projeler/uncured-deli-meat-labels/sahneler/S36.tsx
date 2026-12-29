import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, Panel, RENK, SP, VurguRozet, kameraYolu, kelimeZamani,
  sol } from "../kutuphane";

// Yüksek sandviç solda; sağ panelde porsiyon, sonra doktor/eczacı notu
const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIlac = K(3, "If you take");
  const son = tIlac - 0.3;
  return (
    <>
      <Kamera gorsel="tam/36" sinirla={false} pencere={kameraYolu(t, s.sure, [300, 0, 1920], [330, 24, 1840])}>
        <Etiket t={t} bas={K(2, "pickle")} capa={[1290, 810]} konum={[1340, 610]} metin="PICKLE" renk={RENK.yesil} bitis={son} />
        <Etiket t={t} bas={K(2, "cheese")} capa={[640, 660]} konum={[450, 560]} metin="CHEESE" renk={RENK.altin} bitis={son} />
        <Etiket t={t} bas={K(2, "bread")} capa={[800, 165]} konum={[480, 130]} metin="BREAD" renk={RENK.mercan} bitis={son} />
      </Kamera>
      <Panel a={1} genislik={760} />
      <BaslikBlok t={t} bas={K(0, "serving size")} satirlar={["SERVING", "SIZE"]} x={1560} y={160} boyut={110} hiza="orta" bitis={son} />
      <VurguRozet t={t} bas={K(1, "twice the listed")} vurgu="2×" not="the listed serving" x={1560} y={390} genislik={440} boyut={120}
        renk={RENK.lacivert} bitis={son} />
      <VurguRozet t={t} bas={K(1, "twice the sodium")} vurgu="2×" not="the sodium" x={1560} y={630} genislik={440} boyut={150}
        renk={RENK.mercan} bitis={son} />
      <Not t={t} bas={K(2, "add more")} metin="extras add more sodium" x={1560} y={900} genislik={640} hiza="orta" boyut={32} agirlik={800} bitis={son} />
      {t > son && (
        <div style={{ opacity: 1 - sol(t, tIlac - 0.1) }}>
          <BaslikBlok t={t} bas={K(3, "medicine")} satirlar={["ON BLOOD", "PRESSURE", "MEDICINE?"]} x={1540} y={220}
            boyut={104} hiza="orta" renkler={[RENK.lacivert, RENK.lacivert, RENK.koyuYesil]} />
        </div>
      )}
      <Not t={t} bas={K(3, "mention")} metin="Mention your lunch habits to your" x={1540} y={600} genislik={700} hiza="orta" boyut={34} />
      <Not t={t} bas={K(3, "doctor")} metin="DOCTOR OR PHARMACIST" x={1540} y={660} genislik={700} hiza="orta" boyut={42} agirlik={800}
        renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(3, "pharmacist")} ad="onay" x={1540} y={820} boyut={120} />
    </>
  );
};

export default S36;
