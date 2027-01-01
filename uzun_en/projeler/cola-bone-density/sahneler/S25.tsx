// Sahne 25 — Creighton 2001 testinin düzeni.
import React from "react";
import { Etiket, Kamera, BaslikBlok, KaynakEtiketi, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Saat kadranındaki bozuk rakamlar sade bir kadranla örtülür
const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={279} cy={388} r={47} fill="#EFE8D6" stroke="#5A4A2E" strokeWidth={3} />
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1={279} y1={348} x2={279} y2={356} stroke="#2A241C" strokeWidth={3} transform={`rotate(${i * 30} 279 388)`} />
          ))}
          <path d="M279 388 L308 355 M279 388 L262 408" stroke="#2A241C" strokeWidth={5} strokeLinecap="round" />
          <circle cx={279} cy={388} r={6} fill="#2A241C" />
        </svg>
        <Etiket t={t} bas={K(0, "carbonated")} capa={[750, 560]} konum={[750, 220]} metin="CARBONATED DRINKS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "next")} capa={[279, 340]} konum={[300, 170]} metin="NEXT FEW HOURS" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "study")} satirlar={b.satirlar} x={1130} y={220} boyut={104} />
      <Liste t={t} x={1130} y={500} aralik={130} boyut={38} genislik={740}
        ogeler={[
          { bas: K(0, "women"), metin: "Women aged 20 to 40" },
          { bas: K(0, "different"), metin: "Different carbonated drinks" },
          { bas: K(0, "calcium"), metin: "Calcium lost in urine, measured" },
        ]} />
    </>
  );
};

export default S25;
