// Sahne 16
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

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/17", kirp: [420, 470, 1140, 1010] },
        { gorsel: "tam/21", kirp: [240, 250, 1200, 970] },
        { gorsel: "tam/25", kirp: [180, 260, 980, 860] },
      ]} />
      <Cip t={t} bas={K(1, "different doses")} x={320} y={790} metin="DIFFERENT DOSES" renk={RENK.altin} boyut={28} />
      <Cip t={t} bas={K(1, "measured")} x={750} y={790} metin="DIFFERENT MEASURES" renk={RENK.yesil} boyut={28} />
    </>
  );
};

export default S16;
