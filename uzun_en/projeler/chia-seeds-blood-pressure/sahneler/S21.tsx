// Sahne 21 — 8 denemelik ikinci derleme: üstte ~7, altta ~6 puan; veri sınırlı.
import React from "react";
import { Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cip = (bas: number, bitis: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    if (t >= bitis) return null;
    return (
      <div style={{ position: "absolute", left: 960, top: 820, transform: `translateX(-50%) scale(${sc})`, opacity: al }}>
        <Hap metin={metin} renk={renk} boyut={34} />
      </div>
    );
  };
  const tSinir = K(1, "data were limited");
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "seven points")} vurgu="≈ −7" not="points, top number" x={650} y={135} genislik={360} />
      <VurguRozet t={t} bas={K(0, "six on")} vurgu="≈ −6" not="points, bottom number" x={1290} y={135} genislik={360} renk={RENK.koyuYesil} />
      {cip(K(0, "eight trials"), tSinir, "8 TRIALS POOLED", RENK.altin)}
      {cip(tSinir, 1e9, "AUTHORS: DATA LIMITED", RENK.mercan)}
    </>
  );
};

export default S21;
