// Sahne 10
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Konumu x = orta, y = üst olan küçük hap
const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number }> = ({
  t, bas, x, y, metin, renk = RENK.lacivert, boyut = 32,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
      fontSize: boyut, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/12", kirp: [200, 150, 1080, 810] },
        { gorsel: "tam/15", kirp: [120, 40, 1360, 970] },
        { gorsel: "tam/13", kirp: [90, 80, 1130, 860] },
      ]} />
      <Cip t={t} bas={K(1, "2021")} x={200} y={790} metin="2021" renk={RENK.altin} boyut={30} />
      <Cip t={t} bas={K(1, "Jasmine")} x={540} y={790} metin="JASMINE MAH &amp; TYLER PITRE" boyut={28} />
    </>
  );
};

export default S10;
