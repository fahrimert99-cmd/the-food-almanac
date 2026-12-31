// Sahne 55 — özet: lif + bitkisel omega-3, sonra güvenli kullanım adımları (sağdaki boş kâğıtta).
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "Soak") - 0.25;
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={K(0, "source")} capa={[520, 640]} konum={[1090, 640]} metin="CHIA SEEDS" renk={RENK.koyuYesil} bitis={gec} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "fiber")} vurgu="FIBER" x={1500} y={260} genislik={560} boyut={110} renk={RENK.yesil} bitis={gec} />
      <VurguRozet t={t} bas={K(0, "plant")} vurgu="PLANT OMEGA-3" x={1500} y={500} genislik={560} boyut={80} bitis={gec} />
      <BaslikBlok t={t} bas={K(1, "Soak")} satirlar={[s.meta.baslik!.satirlar[0]]} x={1500} y={220} boyut={112} hiza="orta" />
      <BaslikBlok t={t} bas={K(1, "start")} satirlar={[s.meta.baslik!.satirlar[1]]} x={1500} y={350} boyut={112} hiza="orta"
        renkler={[RENK.koyuYesil]} />
      <Liste t={t} x={1180} y={500} aralik={115} boyut={40} isaret="carpi" genislik={700}
        ogeler={[{ bas: K(1, "never"), metin: "NEVER EAT IT DRY", renk: RENK.mercan }]} />
      <Liste t={t} x={1180} y={615} aralik={115} boyut={40} isaret="onay" genislik={700}
        ogeler={[
          { bas: K(1, "medicines") - 0.2, metin: "KEEP YOUR MEDICINES" },
          { bas: K(1, "checkups"), metin: "KEEP YOUR CHECKUPS" },
        ]} />
    </>
  );
};

export default S55;
