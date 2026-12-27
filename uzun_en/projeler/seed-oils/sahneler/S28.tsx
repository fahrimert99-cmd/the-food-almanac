// Sahne 28
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b0 = c[1].bas - 0.15;
  const tCeyrek = K(2, "quarter") - 0.15;
  const aH = eout(ilerle(t, tCeyrek, 0.4));
  const p = einout(ilerle(t, tCeyrek + 0.1, 0.9));
  const r = 78, cevre = 2 * Math.PI * r;
  const madde = (bas: number, metin: string, y: number) => (
    <>
      <Ikon t={t} bas={bas} ad="uyari" x={1220} y={y} boyut={68} zemin={RENK.mercan} />
      <Not t={t} bas={bas} metin={metin} x={1280} y={y - 23} boyut={36} agirlik={800} />
    </>
  );
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [20, 30, 1820], [0, 0, 1920])}>
        <Etiket t={t} bas={K(2, "just one oil")} capa={[495, 340]} konum={[840, 190]} metin="ONE OIL ONLY" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "important") - 0.1} bitis={b0} metin="IMPORTANT." x={1500} y={430} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "brushed aside") - 0.3} bitis={b0} metin="it shouldn't be brushed aside" x={1500} y={530} hiza="orta" genislik={680} boyut={40} />
      <Baslik t={t} bas={K(1, "real limits") - 0.1} metin={s.meta.baslik!.satirlar[0]} x={1500} y={220} boyut={120} hiza="orta" renk={RENK.lacivert} />
      {/* yaklaşık dörtte biri */}
      {aH > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aH * sol(t, 1e9) }}>
          <circle cx={1280} cy={460} r={r} fill="#FCF8EC" stroke="#DDD5C2" strokeWidth={34} />
          <circle cx={1280} cy={460} r={r} fill="none" stroke={RENK.altin} strokeWidth={34} strokeDasharray={`${cevre * 0.25 * p} ${cevre}`}
            transform="rotate(-90 1280 460)" />
        </svg>
      )}
      <Baslik t={t} bas={tCeyrek + 0.1} metin="≈ ¼" x={1400} y={420} boyut={90} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "stayed")} metin="stayed on the diets a year or more" x={1400} y={475} genislik={440} boyut={30} />
      {madde(K(2, "data"), "INCOMPLETE DATA", 660)}
      {madde(K(2, "tested"), "TESTED ONE OIL", 770)}
    </>
  );
};

export default S28;
