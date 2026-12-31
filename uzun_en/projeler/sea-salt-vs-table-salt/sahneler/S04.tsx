import React from "react";
import { Baslik, BaslikBlok, INTER, Kamera, MARKA, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const UC = [
  { ifade: "Table salt", ad: "TABLE SALT", renk: RENK.lacivert },
  { ifade: "sea salt", ad: "SEA SALT", renk: RENK.altin },
  { ifade: "pink salt", ad: "PINK SALT", renk: RENK.mercan },
];

// Kanal adı -> "tuz nedir" -> üç tuz, tek bileşik
const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSalt = K(1, "Let's start");
  const tUc = K(2, "Table salt");
  const tAyni = K(2, "mostly the same");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])} />
      <Baslik t={t} bas={K(0, "The Food Almanac")} bitis={tSalt - 0.15} metin={MARKA.ad.toUpperCase()} x={960} y={190} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "what salt")} bitis={tUc - 0.15} metin="WHAT IS SALT?" x={960} y={190} boyut={100} hiza="orta" renk={RENK.lacivert} />
      {/* üç ad yan yana (sıra değil, o yüzden ok yok) */}
      {UC.map((u, i) => {
        const [sc, al] = pop(t, K(2, u.ifade), 0.5);
        return (
          <div key={u.ad} style={{ position: "absolute", left: 600 + i * 360, top: 190, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
            background: RENK.kagitAcik, border: `4px solid ${u.renk}`, borderRadius: 999, padding: "14px 34px", whiteSpace: "nowrap",
            fontFamily: INTER, fontWeight: 800, fontSize: 38, letterSpacing: 2, color: RENK.murekkep }}>{u.ad}</div>
        );
      })}
      <BaslikBlok t={t} bas={tAyni} satirlar={s.meta.baslik!.satirlar} x={1540} y={480} boyut={120} hiza="orta" />
      <Baslik t={t} bas={K(2, "sodium chloride")} metin="SODIUM CHLORIDE" x={1540} y={770} boyut={66} hiza="orta" renk={RENK.altin} />
      <Not t={t} bas={K(2, "sodium chloride") + 0.3} metin="the main compound in all three" x={1540} y={830} boyut={30} hiza="orta" genislik={600} />
    </>
  );
};

export default S04;
