// Sahne 5 — armut → bağırsak → kan şekeri: etiketler, parçacıklar ve temsili yükselen eğri.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Parcaciklar, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGlu = K(1, "sugar in your blood");
  const tUp = K(1, "goes up");
  const a = eout(ilerle(t, tGlu + 0.3, 0.5));
  const p = einout(ilerle(t, tUp - 0.1, 0.9));
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <Etiket t={t} bas={K(0, "natural sugars")} capa={[360, 520]} konum={[800, 140]} metin="NATURAL SUGARS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "absorbed")} capa={[800, 760]} konum={[1050, 830]} metin="ABSORBED" renk={RENK.mercan} />
        <Parcaciklar t={t} bas={K(1, "those sugars")} kaynak={[440, 600]} hedef={[780, 640]} adet={28} aralik={0.11} kavis={-180}
          renk={RENK.altin} tohum="s5" hedefYayilma={90} />
      </Kamera>
      <BaslikBlok t={t} bas={tGlu} satirlar={s.meta.baslik?.satirlar ?? []} x={1520} y={220} boyut={104} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={a}>
          <polyline points="1210,460 1210,760 1820,760" fill="none" stroke={RENK.murekkep} strokeWidth={4} />
          <text x={1180} y={610} transform="rotate(-90 1180 610)" textAnchor="middle"
            style={{ fontFamily: INTER, fontWeight: 700, fontSize: 28, fill: RENK.lacivert }}>blood glucose</text>
          <text x={1820} y={800} textAnchor="end" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 24, fill: RENK.gri }}>time →</text>
          <text x={1515} y={850} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 22, letterSpacing: 3, fill: RENK.altin }}>ILLUSTRATIVE</text>
        </g>
        {p > 0 && (
          <path d="M 1215 710 C 1320 710 1360 500 1490 500 C 1620 500 1660 640 1800 670" fill="none" stroke={RENK.mercan}
            strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
        )}
      </svg>
    </>
  );
};

export default S05;
