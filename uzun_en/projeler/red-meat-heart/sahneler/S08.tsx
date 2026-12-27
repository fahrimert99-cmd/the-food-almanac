import React from "react";
import { BolumKarti, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

// Bölüm kartı: iki et türü ve uzun dönem çalışmalar
const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a = eout(ilerle(t, K(1, "millions of adults"), 0.5));
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/09", kirp: [880, 420, 1620, 975] },
        { gorsel: "tam/10", kirp: [480, 250, 1360, 910] },
        { gorsel: "tam/12", kirp: [100, 260, 1180, 1070] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 790, opacity: a, transform: `translateY(${(1 - a) * 12}px)`,
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: "#fff", background: RENK.koyuYesil,
        borderRadius: 999, padding: "14px 32px", whiteSpace: "nowrap" }}>MILLIONS OF ADULTS</div>
    </>
  );
};
export default S08;
