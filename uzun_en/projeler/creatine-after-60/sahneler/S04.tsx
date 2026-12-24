// Sahne 4 — kanal adı ve ilk soru: kreatin nedir?
import React from "react";
import { Etiket, INTER, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "The Food Almanac"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={K(1, "creatine")} capa={[620, 520]} konum={[620, 730]} metin="CREATINE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "actually is")} capa={[1230, 390]} konum={[1330, 195]} metin="WHAT IS IT?" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 14, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "12px 38px", fontFamily: INTER, fontWeight: 800,
        fontSize: 32, letterSpacing: 6, whiteSpace: "nowrap" }}>{MARKA.filigran}</div>
    </>
  );
};

export const ayar = { filigran: false };

export default S04;
