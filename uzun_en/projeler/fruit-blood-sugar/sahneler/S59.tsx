// Sahne 59 — bölüm kartı: "Whole, and measured" (RECAP). Sahne çok kısa (1,9 sn).
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

// Kart görselleri: bütün meyve ve porsiyon ölçüsü (kusursuz 4:3 kırpımlar)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/60", kirp: [100, 130, 1220, 970] },
  { gorsel: "tam/61", kirp: [340, 180, 1540, 1080] },
];

const S59: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S59;
