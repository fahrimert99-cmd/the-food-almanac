// Sahne 28 — İspanya denemesi: üç tabak, günlük miktar ve süre.
import React from "react";
import { Baslik, Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDoz = K(1, "25 to 32 grams");
  const chip = [
    { bas: tDoz, metin: "25–32 GRAMS A DAY", renk: RENK.altin },
    { bas: K(1, "six months"), metin: "6 MONTHS", renk: RENK.koyuYesil },
  ];
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Etiket t={t} bas={K(1, "peanuts")} capa={[965, 700]} konum={[965, 890]} metin="PEANUTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "peanut butter")} capa={[345, 660]} konum={[345, 890]} metin="PEANUT BUTTER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "comparison spread")} capa={[1575, 660]} konum={[1575, 890]} metin="PEANUT-OIL SPREAD" renk={RENK.lacivert} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "Spanish trial")} bitis={tDoz - 0.2} metin="THE SIMPLE ADDITION" x={960} y={165} boyut={86}
        hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 135, display: "flex", justifyContent: "center", gap: 28 }}>
        {chip.map((c) => {
          const [sc, al] = pop(t, c.bas, 0.5);
          return <div key={c.metin} style={{ transform: `scale(${sc})`, opacity: al }}><Hap metin={c.metin} renk={c.renk} boyut={34} /></div>;
        })}
      </div>
    </>
  );
};

export default S28;
