import React from "react";
import { BaslikBlok, Hap, Kamera, KaynakEtiketi, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Sahne 21 — altı aylık deneme: 44 yaban mersini, 42 plasebo; daha hızlı bilgi işleme.
const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tHiz = K(1, "processed information");
  const aI = eout(ilerle(t, K(0, "signs of cognitive decline"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [20, 30, 1860], [50, 60, 1760])} />
      <Panel a={eout(ilerle(t, 0.3, 0.6))} genislik={820} />
      <BaslikBlok t={t} bas={K(0, "six-month")} satirlar={b.satirlar} x={1860} y={200} boyut={120} hiza="sag" />
      <div style={{ position: "absolute", right: 60, top: 300, opacity: aI }}>
        <Hap metin="SIGNS OF COGNITIVE DECLINE" renk={RENK.altin} boyut={26} />
      </div>
      <VurguRozet t={t} bas={K(0, "44")} vurgu="44" not="wild blueberry powder" x={1330} y={420} genislik={360} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "42")} vurgu="42" not="placebo" x={1710} y={420} genislik={300} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={tHiz} vurgu="FASTER" not="information processing, blueberry group" x={1580} y={680} boyut={96} genislik={600} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S21;
