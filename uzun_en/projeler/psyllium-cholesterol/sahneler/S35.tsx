// Sahne 35 — bölüm kartı: dürüst kısım (PART 5).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// x,y = merkez
const PopHap: React.FC<{ t: number; bas: number; metin: string; renk: string; x: number; y: number; boyut?: number }> = ({
  t, bas, metin, renk, x, y, boyut = 34,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})`, whiteSpace: "nowrap" }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

// Bölüm sahnelerinden kusursuz 4:3 kırpımlar (tüpler, terazi kefesi, stetoskop)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/36", kirp: [360, 260, 1200, 890] },
  { gorsel: "tam/37", kirp: [640, 480, 1120, 840] },
  { gorsel: "tam/38", kirp: [640, 140, 1400, 710] },
];

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <PopHap t={t} bas={K(0, "modest")} metin="MODEST, USEFUL TOOL" renk={RENK.altin} x={380} y={800} boyut={32} />
    </>
  );
};

export default S35;
