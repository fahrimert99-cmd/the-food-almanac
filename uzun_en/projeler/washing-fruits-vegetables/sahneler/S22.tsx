// Sahne 22 — yıkamak mikrop sayısını azaltır, sıfırlamaz; yazarlar akan soğuk suda ovmayı önerdi.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Liste, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, random, sol } from "../kutuphane";

// Temsili noktalar: her üç noktadan ikisi yıkamayla kaybolur (sayı vermez)
const NOKTALAR = Array.from({ length: 36 }, (_, i) => ({
  x: 1270 + (i % 9) * 66 + (random(`n${i}x`) - 0.5) * 30,
  y: 490 + Math.floor(i / 9) * 64 + (random(`n${i}y`) - 0.5) * 26,
  kalir: i % 3 === 1,
  sira: random(`n${i}s`),
}));

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYik = K(1, "Washing"), tAz = K(1, "lowers"), tSil = K(1, "wipe them out"), tYazar = K(2, "The authors");
  const aKart = eout(ilerle(t, tYik, 0.5)) * sol(t, tYazar - 0.3);
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={K(2, "produce")} capa={[700, 300]} konum={[1070, 170]} metin="BROCCOLI" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "germ free") - 0.3} satirlar={s.meta.baslik?.satirlar ?? []} x={1850} y={200} boyut={104} hiza="sag" />
      {aKart > 0 && (
        <div style={{ opacity: aKart }}>
          <div style={{ position: "absolute", left: 1220, top: 420, width: 632, height: 380, borderRadius: 26,
            background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }} />
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            {NOKTALAR.map((n, i) => {
              const g = n.kalir ? 0 : eout(ilerle(t, tAz + n.sira * 1.1, 0.5));
              return <circle key={i} cx={n.x} cy={n.y + g * 24} r={15} fill={n.kalir && t >= tSil ? RENK.mercan : RENK.koyuYesil}
                opacity={1 - g} />;
            })}
          </svg>
          <div style={{ position: "absolute", left: 1220, width: 632, top: 746, textAlign: "center", fontFamily: INTER, fontWeight: 800,
            fontSize: 24, letterSpacing: 3, color: RENK.gri }}>GERMS · ILLUSTRATIVE</div>
        </div>
      )}
      <Not t={t} bas={tYazar} metin="The authors advised:" x={1250} y={440} boyut={36} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={1250} y={530} aralik={100} boyut={38} isaret="onay" genislik={620} ogeler={[
        { bas: K(2, "rubbing"), metin: "Rub or brush" },
        { bas: K(2, "cold"), metin: "Cold running tap water", renk: RENK.koyuYesil },
      ]} />
    </>
  );
};

export default S22;
