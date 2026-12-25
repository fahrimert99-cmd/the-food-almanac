// Sahne 48 — hayvansal kaynak: balık, toz ve büyüteç.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, INTER } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [60, 30, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "collagen")} capa={[1150, 750]} konum={[1660, 880]} metin="COLLAGEN" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "fish")} capa={[640, 440]} konum={[300, 300]} metin="SOMETIMES FISH" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "check")} capa={[1340, 560]} konum={[1690, 340]} metin="CHECK THE SOURCE" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "animals")} metin="FROM ANIMALS" x={960} y={140} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      {/* iki koşul yan yana (ok yok: sıra değil) */}
      <div style={{ position: "absolute", left: 640, top: 912, transform: "translate(-50%, -50%)", display: "flex", gap: 24 }}>
        {[{ bas: K(1, "allergies"), metin: "FOOD ALLERGIES?" }, { bas: K(1, "avoid"), metin: "AVOID SOME ANIMAL FOODS?" }].map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik,
              border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
              fontSize: 32, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{o.metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S48;
