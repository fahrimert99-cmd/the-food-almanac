// Sahne 57 — bölüm kartı: özet.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

// 58: yalnızca defterler (saatin bozuk rakamları dışarıda)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/58", kirp: [200, 200, 1100, 875] },
  { gorsel: "tam/59", kirp: [150, 130, 1270, 970] },
  { gorsel: "tam/60", kirp: [180, 280, 1100, 970] },
];

const S57: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S57;
