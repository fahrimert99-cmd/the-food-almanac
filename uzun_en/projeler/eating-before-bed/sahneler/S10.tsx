// Sahne 10 — Japonya çalışması: geç akşam yemeği, gece ve ertesi kahvaltıdan sonra daha yüksek şeker.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [20, 10, 1870], [70, 40, 1760])}>
        <Etiket t={t} bas={K(1, "late evening meal")} capa={[1300, 640]} konum={[1520, 330]} metin="LATE EVENING MEAL" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "blood sugar")} capa={[1420, 700]} konum={[1500, 900]} metin="HIGHER THAT NIGHT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "after breakfast")} capa={[560, 560]} konum={[360, 300]} metin="AFTER BREAKFAST TOO" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Japanese study")} metin="JAPANESE STUDY" x={960} y={135} boyut={84} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "ten young adults")} metin="10 young adults" x={960} y={220} boyut={38} hiza="orta" font="inter" agirlik={800} renk={RENK.altin} />
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
    </>
  );
};

export default S10;
