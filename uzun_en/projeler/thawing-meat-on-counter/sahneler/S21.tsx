// Sahne 21 — 2024 Kore çalışması: uzun oda sıcaklığında çözdürme, taze ete göre çok daha fazla bakteri.
import React from "react";
import { BaslikBlok, Etiket, INTER, KaynakEtiketi, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const m = s.meta;
  const tUzun = K(0, "long,");
  const tCok = K(0, "far more");
  const aG = eout(ilerle(t, tCok - 0.1, 0.5));
  const taze = eout(ilerle(t, K(0, "fresh meat") - 0.1, 0.8));
  const coz = eout(ilerle(t, tCok, 0.9));
  const cubuk = (x: number, h: number, renk: string) => <rect x={x} y={280 - h} width={150} height={h} rx={10} fill={renk} />;
  const etiket = (x: number, a: string, b: string) => (
    <g style={{ fontFamily: INTER, fontWeight: 800, fontSize: 25, fill: RENK.lacivert }} textAnchor="middle">
      <text x={x} y={316}>{a}</text><text x={x} y={346}>{b}</text>
    </g>
  );
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [40, 30, 1780])}>
        {/* görseldeki dikey ton dikişi yumuşatılır */}
        <div style={{ position: "absolute", left: 1180, top: 0, width: 102, height: 1080,
          background: "linear-gradient(to right, rgba(251,249,237,0) 0%, #FBF9ED 92%, #FBF9ED 100%)" }} />
        <Etiket t={t} bas={K(0, "of beef")} capa={[420, 520]} konum={[330, 190]} metin="BEEF" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(0, "bacteria")} capa={[890, 780]} konum={[590, 860]} metin="BACTERIA" renk={RENK.altin} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={tUzun} satirlar={m.baslik?.satirlar ?? []} x={1535} y={210} boyut={92} hiza="orta" />
      <Not t={t} bas={K(0, "room temperature")} metin={m.baslik?.not ?? ""} x={1535} y={380} boyut={28} hiza="orta" genislik={660} agirlik={800} />
      {aG > 0 && (
        <svg width={600} height={420} style={{ position: "absolute", left: 1240, top: 470, opacity: aG }}>
          <rect x={4} y={4} width={582} height={400} rx={28} fill={RENK.kagitAcik} stroke={RENK.lacivert} strokeWidth={3} />
          {cubuk(100, 65 * taze, RENK.yesil)}
          {cubuk(340, 220 * coz, RENK.mercan)}
          <line x1={60} y1={280} x2={530} y2={280} stroke={RENK.murekkep} strokeWidth={4} />
          {etiket(175, "FRESH", "MEAT")}
          {etiket(415, "LONG ROOM", "THAW")}
          <text x={40} y={50} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, fill: RENK.lacivert }}>BACTERIA</text>
          <text x={40} y={392} style={{ fontFamily: INTER, fontWeight: 700, fontSize: 18, letterSpacing: 2, fill: RENK.gri }}>ILLUSTRATIVE</text>
        </svg>
      )}
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(0, "2024")} />}
    </>
  );
};

export default S21;
