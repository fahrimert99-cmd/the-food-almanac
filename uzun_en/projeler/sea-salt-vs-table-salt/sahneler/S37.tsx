// Sahne 37 — yaygın sodyum kaynakları: sofradakiler etiketlenir, kalanlar hap olarak akar.
import React from "react";
import { Etiket, INTER, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, sol, pop } from "../kutuphane";

const DIGER = [
  { ifade: "burritos", metin: "BURRITOS" }, { ifade: "tacos", metin: "TACOS" }, { ifade: "chicken", metin: "CHICKEN DISHES" },
  { ifade: "pasta", metin: "PASTA DISHES" }, { ifade: "burgers", metin: "BURGERS" },
];
const X = [170, 390, 670, 1010, 1300];

// zamanlı hap etiketi (x,y = merkez)
const ZHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string }> = ({ t, bas, metin, x, y, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 24px", fontFamily: INTER, fontWeight: 800,
      fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGoz = K(2, "easy to overlook");
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [10, 0, 1900], [70, 30, 1800])}>
        <Etiket t={t} bas={K(0, "deli sandwiches")} capa={[470, 420]} konum={[300, 290]} metin="DELI SANDWICHES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "pizza")} capa={[1030, 730]} konum={[1640, 850]} metin="PIZZA" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "soups")} capa={[1330, 300]} konum={[1700, 230]} metin="SOUPS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "savory snacks")} capa={[640, 800]} konum={[300, 850]} metin="SAVORY SNACKS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "bread")} capa={[1500, 610]} konum={[1710, 440]} metin="BREAD" renk={RENK.altin} />
      </Kamera>
      {/* görselde olmayanlar üst sırada */}
      <div style={{ opacity: sol(t, tGoz - 0.3) }}>
        {DIGER.map((d, i) => (
          <ZHap key={d.metin} t={t} bas={K(0, d.ifade)} metin={d.metin} x={X[i] + 40} y={150} renk={RENK.lacivert} />
        ))}
      </div>
      <Not t={t} bas={tGoz} metin="EASY TO OVERLOOK" x={760} y={110} hiza="orta" genislik={900} boyut={56} agirlik={800} renk={RENK.mercan} />
    </>
  );
};

export default S37;
