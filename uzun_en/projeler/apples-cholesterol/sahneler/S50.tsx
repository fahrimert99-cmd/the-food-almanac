// Sahne 50 — bölüm kartı: özet.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

// Kart görselleri: 51, 52, 53 (takvim yazıları ve imza kırpım dışında)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/51", kirp: [180, 290, 1000, 905] },
  { gorsel: "tam/52", kirp: [500, 180, 1540, 960] },
  { gorsel: "tam/53", kirp: [560, 300, 1400, 930] },
];

const S50: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S50;
