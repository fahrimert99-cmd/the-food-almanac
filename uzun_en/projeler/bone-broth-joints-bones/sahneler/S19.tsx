// Sahne 19 — kan glisini: benzer yükseklik, daha yavaş (temsili çizim).
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Temsili eğriler: tepe aynı yükseklikte, et suyununki daha geç
const egri = (tepe: number) => Array.from({ length: 81 }, (_, i) => {
  const x = i / 80, u = x / tepe;
  return [1130 + x * 690, 800 - 290 * Math.pow(u * Math.exp(1 - u), 1.6)] as [number, number];
});
const HIZLI = egri(0.25), YAVAS = egri(0.55);

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const aE = eout(ilerle(t, K(0, "glycine") - 0.2, 0.6));
  const cizgi = (p: [number, number][], bas: number, sure: number, renk: string) => {
    const n = Math.round(eout(ilerle(t, bas, sure)) * p.length);
    return n > 1 && <polyline points={p.slice(0, n).map((q) => q.join(",")).join(" ")} fill="none" stroke={renk} strokeWidth={10}
      strokeLinecap="round" strokeLinejoin="round" />;
  };
  const tColl = K(0, "as high"), tBroth = K(0, "just more");
  const yazi = { fontFamily: INTER, fontWeight: 800, fontSize: 28 };
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1840])}>
        <Etiket t={t} bas={K(0, "Their blood")} capa={[300, 560]} konum={[260, 170]} metin="CAFÉ BROTH" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "collagen")} capa={[900, 660]} konum={[860, 170]} metin="COLLAGEN 20 g" renk={RENK.koyuYesil} />
      </Kamera>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aE}>
          <polyline points="1130,460 1130,800 1830,800" fill="none" stroke={RENK.murekkep} strokeWidth={4} />
          <text x={1108} y={630} transform="rotate(-90 1108 630)" textAnchor="middle" style={{ ...yazi, fill: RENK.lacivert }}>blood glycine</text>
          <text x={1830} y={838} textAnchor="end" style={{ ...yazi, fill: RENK.lacivert }}>time →</text>
          <text x={1140} y={880} style={{ ...yazi, fontSize: 22, letterSpacing: 3, fill: RENK.gri }}>ILLUSTRATIVE</text>
        </g>
        {cizgi(HIZLI, tColl, 1.4, RENK.koyuYesil)}
        {cizgi(YAVAS, tBroth - 0.1, 1.6, RENK.altin)}
        <text x={1235} y={488} opacity={eout(ilerle(t, tColl + 0.4, 0.4))} style={{ ...yazi, fill: RENK.koyuYesil }}>COLLAGEN</text>
        <text x={1520} y={488} opacity={eout(ilerle(t, tBroth + 0.5, 0.4))} style={{ ...yazi, fill: RENK.altin }}>BROTH: SLOWER</text>
      </svg>
      <BaslikBlok t={t} bas={K(1, "rich broth")} satirlar={b.satirlar} x={1140} y={220} boyut={100} />
    </>
  );
};

export default S19;
