// Sahne 38 — kan akışı fikri: damar gevşeyip genişleyebilir (temsili çizim).
import React from "react";
import { BaslikBlok, Etiket, Hap, INTER, Kamera, Not, Parcaciklar, RENK, SP, eout, einout, ilerle, kameraYolu, kelimeZamani, pop, random, sol } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const a1 = K(0, "Anthocyanins"), a2 = K(0, "smaller compounds"), a3 = K(0, "relax");
  const bb = K(1, "Your brain");
  const gen = einout(ilerle(t, a3, 1.3));
  const h = 46 + 40 * gen;
  const cy = 700;
  const gorun = eout(ilerle(t, K(0, "may help") - 0.2, 0.5));
  const haplar = [{ bas: a1, m: "ANTHOCYANINS", y: 330 }, { bas: a2, m: "SMALLER COMPOUNDS", y: 430 }];
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1820])}>
        <Etiket t={t} bas={bb} capa={[520, 440]} konum={[360, 130]} metin="YOUR BRAIN" renk={RENK.altin} />
        <Parcaciklar t={t} bas={K(1, "steady supply")} kaynak={[340, 560]} hedef={[780, 320]} adet={34} kavis={-60} yayilma={40} renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={0.4} satirlar={b.satirlar} x={1490} y={150} boyut={100} hiza="orta" />
      <Not t={t} bas={0.9} metin={b.not!} x={1490} y={222} hiza="orta" genislik={500} />
      {haplar.map((p) => {
        const [sc, al] = pop(t, p.bas, 0.5);
        return (
          <div key={p.m} style={{ position: "absolute", left: 1490, top: p.y, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
            <Hap metin={p.m} renk={RENK.lacivert} />
          </div>
        );
      })}
      <Not t={t} bas={a2} metin="↓" x={1490} y={378} hiza="orta" genislik={60} agirlik={800} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: gorun }}>
        <rect x={1140} y={cy - h} width={700} height={2 * h} fill="#F2C9BC" />
        {[-1, 1].map((y) => (
          <rect key={y} x={1140} y={cy + y * h - 11} width={700} height={22} rx={11} fill={RENK.mercan} />
        ))}
        {Array.from({ length: 18 }, (_, i) => {
          const x = 1155 + ((random(`x${i}`) * 670 + t * (90 + 70 * gen)) % 670);
          return <circle key={i} cx={x} cy={cy + (random(`y${i}`) - 0.5) * 2 * (h - 26)} r={10} fill="#A8392A" />;
        })}
      </svg>
      <Not t={t} bas={a3} bitis={bb - 0.2} metin="VESSELS RELAX AND WIDEN?" x={1490} y={806} hiza="orta" genislik={700} agirlik={800} />
      <div style={{ position: "absolute", left: 1490, top: 806, transform: "translateX(-50%)", opacity: eout(ilerle(t, K(1, "steady supply"), 0.5)) * sol(t, 1e9),
        fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.koyuYesil, whiteSpace: "nowrap" }}>STEADY SUPPLY</div>
      <Not t={t} bas={K(0, "may help")} metin="ILLUSTRATIVE" x={1490} y={866} hiza="orta" genislik={300} boyut={22} agirlik={800} renk={RENK.gri} />
    </>
  );
};

export default S38;
