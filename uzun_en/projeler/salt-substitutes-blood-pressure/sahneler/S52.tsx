// Sahne 52 — bölüm kartı: özet.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/53", kirp: [360, 120, 1640, 1080] },
  { gorsel: "tam/54", kirp: [200, 90, 1520, 1080] },
  { gorsel: "tam/55", kirp: [420, 240, 1540, 1080] },
];

const S52: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S52;
