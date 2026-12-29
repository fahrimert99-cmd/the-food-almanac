import React from "react";
import { AbsoluteFill, ANTON, Baslik, Etiket, INTER, Ikon, IkonYol, Kamera, KaynakEtiketi, Liste, Not, Ortu, Panel, RENK, SP, VurguRozet, BolumKarti, eout, einout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Sahne 15: araştırma mutfağı solda, çalışmanın künyesi sağ panelde.
const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const z = einout(ilerle(t, 0, s.sure + 0.7));
  return (
    <>
      {/* duvardaki sahte yazı kadraj üstünde kalır (y >= 195) */}
      <Kamera gorsel="tam/15" pencere={[240 + 15 * z, 195 + 5 * z, 1500 - 40 * z]} />
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sag" genislik={820} opak={0.98} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "2017")} metin="2017" x={1500} y={220} boyut={140} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "Canadian")} metin="Canadian-led team" x={1500} y={310} hiza="orta" genislik={600} boyut={36} />
      <Baslik t={t} bas={K(0, "tightly controlled")} metin="TIGHTLY CONTROLLED" x={1500} y={420} boyut={62} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "92")} vurgu="92" not="adults" x={1500} y={490} genislik={300} boyut={120} />
      <Liste t={t} x={1240} y={730} aralik={82} boyut={36} isaret="nokta" genislik={640} ogeler={[
        { bas: K(0, "abdominal obesity"), metin: "Abdominal obesity", renk: RENK.altin },
        { bas: K(0, "low HDL"), metin: "Low HDL cholesterol", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S15;
