// Sahne 22 — "reduced sodium": en az %25 daha az; bir karşılaştırma, küçük olduğu sözü değil.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Zamanlı hap (merkez x,y)
const Cip: React.FC<{ t: number; bas: number; metin: string; renk: string; x: number; y: number; boyut?: number; bitis?: number }> = ({
  t, bas, metin, renk, x, y, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1780])}>
        <Etiket t={t} bas={K(0, "regular version")} metin="REGULAR VERSION" renk={RENK.lacivert} capa={[420, 330]} konum={[360, 140]} />
        <Etiket t={t} bas={K(0, "that product")} metin="REDUCED SODIUM" renk={RENK.yesil} capa={[810, 330]} konum={[860, 140]} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Reduced sodium")} satirlar={b.satirlar} x={1490} y={220} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "25 percent")} vurgu="25%" not={b.not} x={1490} y={430} genislik={480} boyut={130} />
      <Cip t={t} bas={K(1, "comparison")} metin="A COMPARISON" renk={RENK.altin} x={1490} y={750} />
      <Not t={t} bas={K(1, "not a promise")} metin="not a promise that the number is small" x={1490} y={800} hiza="orta" genislik={640} boyut={32} />
    </>
  );
};

export default S22;
