// Sahne 49 — ilacı bırakma, doktora danış.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Ortalanmış, pop ile gelen hap
const Cip: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string; boyut?: number }> = (
  { t, bas, bitis = 1e9, x, y, metin, renk, boyut = 30 }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t2 = c[1].bas, t3 = c[2].bas;
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1830])}>
        <Etiket t={t} bas={K(0, "eating apples")} bitis={t3 - 0.2} capa={[900, 340]} konum={[960, 180]} metin="APPLES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "your doctor")} capa={[690, 660]} konum={[960, 860]} metin="ASK YOUR DOCTOR" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "don't") - 0.2} satirlar={["KEEP YOUR", "MEDICINE"]} x={1500} y={300} boyut={128} hiza="orta" />
      <Cip t={t} bas={K(0, "stop")} bitis={t2 - 0.2} x={1500} y={600} metin="DON'T STOP OR CHANGE" renk={RENK.mercan} boyut={36} />
      <Cip t={t} bas={K(0, "statin")} bitis={t2 - 0.2} x={1500} y={700} metin="STATIN OR OTHER" renk={RENK.altin} boyut={32} />
      <Cip t={t} bas={K(1, "Food and medicine")} x={1500} y={600} metin="FOOD + MEDICINE" renk={RENK.yesil} boyut={38} />
      <Not t={t} bas={K(1, "side by side")} metin="can work side by side" x={1500} y={650} hiza="orta" genislik={600} boyut={40} />
      <Not t={t} bas={K(2, "questions")} metin="Bring your questions" x={1500} y={760} hiza="orta" genislik={600} boyut={40} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S49;
