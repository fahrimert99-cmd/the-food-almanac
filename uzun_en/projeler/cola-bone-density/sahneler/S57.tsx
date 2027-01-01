// Sahne 57 — bölüm kartı: özet.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

// özet sahnelerinin görsellerinden 4:3 kırpımlar
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/58", kirp: [220, 60, 1580, 1080] },
  { gorsel: "tam/59", kirp: [360, 90, 1560, 990] },
  { gorsel: "tam/60", kirp: [80, 60, 1200, 900] },
];

const S57: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S57;
