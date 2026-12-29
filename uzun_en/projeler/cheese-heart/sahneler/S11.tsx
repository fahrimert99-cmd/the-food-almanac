import React from "react";
import { AbsoluteFill, ANTON, Baslik, Etiket, INTER, Ikon, IkonYol, Kamera, KaynakEtiketi, Liste, Not, Ortu, Panel, RENK, SP, VurguRozet, BolumKarti, eout, einout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Sahne 11: bölüm kartı (PART 2).
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/12", kirp: [90, 190, 730, 670] },
  { gorsel: "tam/14", kirp: [200, 130, 1200, 880] },
  { gorsel: "tam/16", kirp: [360, 150, 1360, 900] },
];

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "cholesterol"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999,
        padding: "8px 30px 8px 10px", fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert, whiteSpace: "nowrap" }}>
        <span style={{ width: 46, height: 46, borderRadius: "50%", background: RENK.altin, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IkonYol ad="soru" boyut={32} renk="#fff" />
        </span>
        SAME EFFECT ON CHOLESTEROL?
      </div>
    </>
  );
};

export default S11;
