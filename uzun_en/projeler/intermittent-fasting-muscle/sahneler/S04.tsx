// Sahne 4 — kanal tanıtımı: açık kitabın boş sayfalarına yazı.
import React from "react";
import { Baslik, Kamera, MARKA, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tAd = K(0, "Food Almanac");
  const cizgi = eout(ilerle(t, tAd + 0.3, 0.7));
  const kelimeler = MARKA.ad.toUpperCase().split(" ");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1790])}>
        {/* sayfadaki sahte rakam ve cep saatinin bozuk kadranı */}
        <div style={{ position: "absolute", left: 425, top: 820, width: 80, height: 45,
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #F4F1E8 0%, #F4F1E8 60%, rgba(244,241,232,0) 100%)" }} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(1565 829) rotate(-4)">
            <ellipse rx={56} ry={38} fill="#F3F0E6" />
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i * Math.PI) / 6;
              return <line key={i} x1={Math.sin(a) * 45} y1={-Math.cos(a) * 30} x2={Math.sin(a) * 52} y2={-Math.cos(a) * 35} stroke="#302822" strokeWidth={3} />;
            })}
            <line x1={0} y1={0} x2={-26} y2={-12} stroke="#302822" strokeWidth={4} strokeLinecap="round" />
            <line x1={0} y1={0} x2={22} y2={17} stroke="#302822" strokeWidth={3} strokeLinecap="round" />
            <circle r={5} fill="#302822" />
          </g>
        </svg>
        {kelimeler.map((m, i) => (
          <Baslik key={m + i} t={t} bas={tAd - 0.3 + i * 0.22} metin={m} x={625} y={400 + i * 110} boyut={i === 0 ? 64 : 92} hiza="orta"
            renk={i === kelimeler.length - 1 ? RENK.koyuYesil : RENK.lacivert} />
        ))}
        <div style={{ position: "absolute", left: 625 - 110 * cizgi, top: 700, width: 220 * cizgi, height: 6, background: RENK.altin }} />
        <Baslik t={t} bas={c[1].bas} metin="WHAT PEOPLE MEAN BY" x={1210} y={350} boyut={28} hiza="orta" font="inter" renk={RENK.altin} aralik={3} />
        <Baslik t={t} bas={K(1, "intermittent")} metin="INTERMITTENT" x={1215} y={460} boyut={84} hiza="orta" renk={RENK.lacivert} />
        <Baslik t={t} bas={K(1, "fasting")} metin="FASTING" x={1235} y={570} boyut={118} hiza="orta" renk={RENK.koyuYesil} />
      </Kamera>
    </>
  );
};

// kitapta kanal adı zaten yazıyor
export const ayar = { filigran: false };

export default S04;
