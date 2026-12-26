// Sahne 40 — 1. adım: çayı öğün arasına al; kahveyi yemekten bir saat önce.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Hap, INTER, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// merkezden konumlanan, zamanlı hap
const HapA: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; bitis?: number }> = ({ t, bas, x, y, metin, bitis = 1e9 }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al * sol(t, bitis) }}>
      <Hap metin={metin} renk={RENK.koyuYesil} />
    </div>
  );
};

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, 0.05, 0.5);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1850])}>
        <Etiket t={t} bas={K(2, "an hour")} capa={[800, 440]} konum={[960, 200]} renk={RENK.koyuYesil} metin="1 HOUR" />
      </Kamera>
      <div style={{ position: "absolute", left: 1500, top: 120, transform: `translateX(-50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.altin, color: "#fff", borderRadius: 999, padding: "10px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 30,
        letterSpacing: 4 }}>STEP 1</div>
      <HapA t={t} bas={K(1, "away from")} x={1500} y={250} metin="AWAY FROM IRON-RICH MEALS" />
      <BaslikBlok t={t} bas={K(2, "between meals")} satirlar={b.satirlar} x={1500} y={390} boyut={130} hiza="orta" />
      <Not t={t} bas={K(2, "at least")} metin={b.not!} x={1500} y={625} boyut={38} hiza="orta" genislik={700} agirlik={800} />
      <Not t={t} bas={K(3, "With coffee")} metin="With coffee:" x={1500} y={735} boyut={34} hiza="orta" genislik={500} />
      <AdimAkisi t={t} x={1500} y={840} boyut={30} numarali={false} adimlar={[
        { bas: K(3, "coffee"), metin: "COFFEE", renk: RENK.altin },
        { bas: K(3, "an hour"), metin: "1 HOUR", renk: RENK.lacivert },
        { bas: K(3, "you eat"), metin: "MEAL", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S40;
