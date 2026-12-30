// Sahne 27 — kısa vade: fıstık tek başına kan şekerini çok az yükseltir. Yazılar sağda.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Liste, Not, Panel, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1780])}>
        <Etiket t={t} bas={K(1, "Pistachios")} capa={[805, 620]} konum={[840, 340]} metin="PISTACHIOS" renk={RENK.yesil} />
      </Kamera>
      {/* görseldeki dikey kâğıt tonu izi örtülür */}
      <Panel a={1} taraf="sag" genislik={1100} opak={1} />
      <Not t={t} bas={K(0, "short term")} metin="THE SHORT TERM" x={1150} y={180} boyut={34} renk={RENK.altin} agirlik={800} />
      <Liste t={t} x={1150} y={270} aralik={92} boyut={40} isaret="nokta" genislik={700} ogeler={[
        { bas: K(1, "mostly fat"), metin: "MOSTLY FAT", renk: RENK.altin },
        { bas: K(1, "protein"), metin: "SOME PROTEIN" },
        { bas: K(1, "fiber"), metin: "SOME FIBER" },
      ]} />
      <Not t={t} bas={K(1, "on their own")} metin="ON THEIR OWN:" x={1150} y={600} boyut={34} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "barely")} satirlar={s.meta.baslik?.satirlar ?? []} x={1146} y={720} boyut={128} renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(1, "blood sugar")} metin="in blood sugar" x={1150} y={808} boyut={36} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S27;
