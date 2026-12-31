// Sahne 27 — bölüm kartı: konserve sebze daha mı kötü? (PART 4)
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop, sol } from "../kutuphane";

// Zamanlı hap (merkez x,y)
const Cip: React.FC<{ t: number; bas: number; metin: string; renk: string; x: number; y: number; boyut?: number; bitis?: number }> = ({
  t, bas, metin, renk, x, y, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

// Kart görselleri: bölüm sahnelerinden kusursuz 4:3 kırpımlar
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/29", kirp: [280, 60, 1620, 1065] },
  { gorsel: "tam/28", kirp: [200, 230, 1300, 1055] },
  { gorsel: "tam/32", kirp: [180, 160, 1380, 1060] },
];

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <Cip t={t} bas={K(1, "nutrients")} metin="NUTRIENTS" renk={RENK.yesil} x={270} y={830} />
      <Cip t={t} bas={K(1, "price")} metin="PRICE" renk={RENK.altin} x={540} y={830} />
    </>
  );
};

export default S27;
