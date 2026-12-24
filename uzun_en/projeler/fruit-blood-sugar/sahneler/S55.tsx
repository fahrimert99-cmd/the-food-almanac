// Sahne 55 — adım 5: kendi yanıtını ölç.
import React from "react";
import { Baslik, Etiket, Kamera, ANTON, INTER, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Adım rozeti: beş adımlık dizi
const Adim: React.FC<{ t: number; no: number; x: number; y: number }> = ({ t, no, x, y }) => {
  const [sc, al] = pop(t, 0.05, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%", display: "flex",
      alignItems: "center", gap: 14, background: RENK.lacivert, borderRadius: 999, padding: "8px 28px 8px 8px", color: "#fff",
      fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 3 }}>
      <span style={{ width: 54, height: 54, borderRadius: "50%", background: RENK.altin, display: "flex", alignItems: "center",
        justifyContent: "center", fontFamily: ANTON, fontSize: 32, letterSpacing: 0 }}>{no}</span>
      STEP {no} OF 5
    </div>
  );
};

// Senkron hap
const Rozet: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, metin, x, y, renk = RENK.yesil, boyut = 34, bitis = 1e9 }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER, fontWeight: 800,
      fontSize: boyut, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 25, 1830])}>
        <Etiket t={t} bas={K(2, "glucose meter")} capa={[660, 290]} konum={[660, 110]} metin="GLUCOSE METER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "one fruit")} capa={[300, 700]} konum={[240, 920]} metin="ONE FRUIT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "another")} capa={[1000, 680]} konum={[1100, 920]} metin="ANOTHER" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.3, 0.6))} genislik={700} opak={0.6} />
      <Adim t={t} no={5} x={1380} y={120} />
      {s.meta.baslik!.satirlar.map((m, i) => (
        <Baslik key={m} t={t} bas={K(1, "Check") + i * 0.2} metin={m} x={1560} y={270 + i * 108} boyut={92} hiza="orta"
          renk={i ? RENK.koyuYesil : RENK.lacivert} />
      ))}
      <Liste t={t} x={1300} y={480} aralik={92} boyut={34} isaret="onay" genislik={580} ogeler={[
        { bas: K(2, "care team"), metin: "Ask when to test" },
        { bas: K(2, "equal servings"), metin: "Equal servings" },
        { bas: K(3, "Write down"), metin: "Write down what you ate" },
        { bas: K(3, "pattern"), metin: "Look for a pattern" },
      ]} />
      <Rozet t={t} bas={K(3, "several days")} metin="OVER SEVERAL DAYS" x={1560} y={890} renk={RENK.altin} />
    </>
  );
};

export default S55;
