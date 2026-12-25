// Sahne 58 — kanıt özeti: solda defterler, sağda üç sonuç. Saat (bozuk rakamlar) baştan sona örtülü.
import React from "react";
import { Baslik, Kamera, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/58" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1830])} />
      <div style={{ position: "absolute", left: 1095, top: 0, bottom: 0, right: 0,
        background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 35px, ${kagit(1)} 100%)` }} />
      <Baslik t={t} bas={K(0, "two small trials")} metin="TWO SMALL TRIALS" x={1490} y={180} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "older adults")} metin="Older adults on magnesium" x={1490} y={244} hiza="orta" genislik={700} />
      <VurguRozet t={t} bas={K(0, "about 17")} vurgu="≈17 MIN" not="faster to fall asleep" x={1490} y={330} genislik={520} boyut={128} />
      <VurguRozet t={t} bas={K(0, "low to very low")} vurgu="LOW TO VERY LOW" not="quality of evidence" x={1490} y={565} genislik={640}
        boyut={64} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(0, "a larger trial")} vurgu="LARGER TRIAL" x={1490} y={755} genislik={640} boyut={52} renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "no edge")} metin="No edge over placebo" x={1490} y={880} boyut={40} agirlik={800} hiza="orta" genislik={700} />
    </>
  );
};

export default S58;
