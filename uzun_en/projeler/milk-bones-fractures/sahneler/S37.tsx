// Sahne 37 — NIH günlük kalsiyum: solda kiler rafı, sağda iki rozet.
import React from "react";
import { BaslikBlok, KaynakEtiketi, Kamera, SP, RENK, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  return (
    <>
      {/* alt sınır ~1000: sol alttaki imza dışarıda */}
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1770], [20, 10, 1700])} />
      <BaslikBlok t={t} bas={0.3} satirlar={b?.satirlar ?? []} x={1540} y={180} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "1,200")} vurgu={b?.vurgu ?? ""} not={b?.not} x={1540} y={400} genislik={520} boyut={130} />
      <VurguRozet t={t} bas={K(1, "1,000")} vurgu="1,000 mg" not="men aged 51–70" x={1540} y={680} genislik={520} boyut={100} renk={RENK.koyuYesil} />
      <KaynakEtiketi t={t} metin="National Institutes of Health" bas={K(0, "National")} />
    </>
  );
};

export default S37;
