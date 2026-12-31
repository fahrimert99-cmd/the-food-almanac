// Sahne 39
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop, sol } from "../kutuphane";

// Senkron hap (ekran koordinatı, x/y = merkez)
const H: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string; boyut?: number }> = ({
  t, bas, bitis = 1e9, x, y, metin, renk, boyut = 30,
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

// 41 kadranındaki sahte yazı yüzünden 41 kullanılmadı
const G: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/43", kirp: [90, 240, 1050, 960] },
  { gorsel: "tam/42", kirp: [380, 210, 1580, 1110] },
  { gorsel: "tam/44", kirp: [100, 190, 1060, 910] },
];

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={G} />
      <H t={t} bas={K(1, "how much sodium")} x={340} y={820} metin="HOW MUCH SODIUM" renk={RENK.altin} />
      <H t={t} bas={K(1, "whatever color")} x={780} y={820} metin="ANY SALT COLOR" renk={RENK.mercan} />
    </>
  );
};

export default S39;
