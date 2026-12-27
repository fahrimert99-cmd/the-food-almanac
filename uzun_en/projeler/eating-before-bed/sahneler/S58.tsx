// Sahne 58 — özet bölüm kartı (çok kısa; ek öğe yok).
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/59", kirp: [30, 150, 1030, 900] },
  { gorsel: "tam/60", kirp: [100, 480, 820, 1020] },
  { gorsel: "tam/61", kirp: [340, 130, 1600, 1075] },
];

const S58: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S58;
