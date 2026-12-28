// Sahne 12 — 75 kişi, yaş 43, kısmen rastgele: keşif denemesi.
import React from "react";
import { Baslik, Hap, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b2 = c[2].bas - 0.15;
  const haplar = [
    { bas: K(1, "about 43"), metin: "AVERAGE AGE ABOUT 43", renk: RENK.altin },
    { bas: K(1, "most were women"), metin: "MOSTLY WOMEN", renk: RENK.altin },
    { bas: K(1, "partly"), metin: "ONLY PARTLY RANDOMIZED", renk: RENK.mercan },
  ];
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [24, 0, 1872])} />
      <VurguRozet t={t} bas={K(0, "75 people")} bitis={b2} vurgu="75" not="people with complete data" x={240} y={70} genislik={400} boyut={110} />
      {haplar.map((h, i) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={i} style={{ position: "absolute", right: 60, top: 116 + i * 76, transform: `scale(${sc})`, transformOrigin: "100% 50%",
            opacity: al * sol(t, b2) }}>
            <Hap metin={h.metin} renk={h.renk} boyut={28} />
          </div>
        );
      })}
      <Baslik t={t} bas={K(2, "exploratory")} metin="EXPLORATORY TRIAL" x={960} y={92} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(2, "first look")} metin="A first look, not a final answer" x={960} y={150} hiza="orta" genislik={900} boyut={34} />
    </>
  );
};

export default S12;
