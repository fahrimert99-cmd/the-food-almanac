// Sahne 37 — 86 fındık çalışması: ağırlık neredeyse sabit; bir fıstık analizinde küçük artış.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 34, 1820])}>
        <Etiket t={t} bas={K(1, "peanut analysis")} capa={[1300, 815]} konum={[1600, 870]} metin="ONE PEANUT ANALYSIS" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "86")} vurgu="86" not="TRIALS OF DIFFERENT NUTS" x={330} y={230} genislik={430} boyut={140} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "barely moved")} vurgu="≈ STEADY" not="AVERAGE BODY WEIGHT" x={330} y={540} genislik={430} boyut={76}
        renk={RENK.yesil} />
      <VurguRozet t={t} bas={K(1, "small gain")} vurgu="SMALL GAIN" not="in people at high cardiometabolic risk" x={1570} y={260}
        genislik={470} boyut={74} renk={RENK.mercan} />
      <Baslik t={t} bas={K(2, "Portions")} metin="PORTIONS COUNT" x={1570} y={600} boyut={76} renk={RENK.lacivert} hiza="orta" />
    </>
  );
};

export default S37;
