// Sahne 47 — diyabeti olanlar için.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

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

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSon = c[1].bas;
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <Etiket t={t} bas={K(0, "natural sugars")} capa={[1260, 420]} konum={[1630, 250]} metin="NATURAL SUGARS" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "diabetes") - 0.2} satirlar={["IF YOU HAVE DIABETES"]} x={960} y={110} boyut={76} hiza="orta" />
      <Cip t={t} bas={K(0, "carbohydrates")} x={680} y={915} metin="COUNT AS CARBS" renk={RENK.altin} boyut={34} />
      <Cip t={t} bas={K(0, "care team")} x={1250} y={915} metin="ASK YOUR CARE TEAM" renk={RENK.yesil} boyut={34} />
      <VurguRozet t={t} bas={tSon} vurgu="2" not="large apples add up" x={1728} y={540} genislik={304} boyut={120} renk={RENK.mercan} />
    </>
  );
};

export default S47;
