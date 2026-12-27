// Sahne 32 — gözlem, deney değil: katılımcı profili ve yaşam biçimi farkı.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t3 = c[2].bas;
  const [s1, a1] = pop(t, K(0, "observation"), 0.5);
  const [s2, a2] = pop(t, K(0, "not an experiment"), 0.5);
  const profil = [["MOSTLY WHITE", K(1, "mostly white")], ["MOSTLY WOMEN", K(1, "mostly women")], ["SELF-REPORTED DIETS", K(1, "reported")]] as const;
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 60, 1760])}>
        <Etiket t={t} bas={K(2, "live differently")} capa={[520, 620]} konum={[340, 250]} metin="OTHER HABITS?" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "pour oil")} capa={[1270, 580]} konum={[1550, 270]} metin="OIL POURERS" renk={RENK.altin} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 70, transform: "translateX(-50%)", display: "flex", gap: 22, alignItems: "center",
        opacity: sol(t, c[1].bas - 0.2), whiteSpace: "nowrap" }}>
        <div style={{ opacity: a1, transform: `scale(${s1})`, background: RENK.lacivert, color: "#fff", borderRadius: 20, padding: "4px 30px",
          fontFamily: ANTON, fontSize: 66 }}>OBSERVATION</div>
        <div style={{ opacity: a2, transform: `scale(${s2})`, background: RENK.kagitAcik, border: `4px solid ${RENK.mercan}`, color: RENK.mercan,
          borderRadius: 20, padding: "0 30px", fontFamily: ANTON, fontSize: 66 }}>NOT AN EXPERIMENT</div>
      </div>
      <div style={{ position: "absolute", left: 960, top: 80, transform: "translateX(-50%)", display: "flex", gap: 22,
        opacity: sol(t, t3 - 0.2), whiteSpace: "nowrap" }}>
        {profil.map(([ad, bas]) => {
          const [sc, al] = pop(t, bas, 0.45);
          return <div key={ad} style={{ opacity: al, transform: `scale(${sc})`, background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`,
            borderRadius: 999, padding: "14px 32px", fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 2, color: RENK.lacivert,
            boxShadow: "0 8px 22px rgba(48,40,34,0.18)" }}>{ad}</div>;
        })}
      </div>
    </>
  );
};

export default S32;
