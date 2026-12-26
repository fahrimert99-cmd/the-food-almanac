import React from "react";
import { ANTON, BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Bölüm kartı: iki sayı ve 130 / 80 eşiği
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/06", kirp: [80, 300, 1040, 1020] },
  { gorsel: "tam/07", kirp: [500, 420, 1100, 870] },
  { gorsel: "tam/08", kirp: [80, 190, 1040, 910] },
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const sayilar = [
    { ad: "TOP", alt: "heart beats", deger: "130", bas: K(1, "The top one"), dBas: K(3, "130") },
    { ad: "BOTTOM", alt: "between beats", deger: "80", bas: K(2, "The bottom one"), dBas: K(3, "80") },
  ];
  const [hs, ha] = pop(t, K(3, "or higher"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 770, display: "flex", alignItems: "center", gap: 18 }}>
        {sayilar.map((n) => {
          const [sc, al] = pop(t, n.bas, 0.5);
          const [ds, da] = pop(t, n.dBas, 0.5);
          return (
            <div key={n.ad} style={{ transform: `scale(${sc})`, opacity: al, width: 250, height: 170, background: RENK.kagitAcik,
              border: `3px solid ${RENK.lacivert}`, borderRadius: 22, textAlign: "center", fontFamily: INTER, fontWeight: 800,
              color: RENK.lacivert, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
              <div style={{ fontSize: 24, letterSpacing: 3, marginTop: 10 }}>{n.ad}</div>
              <div style={{ height: 90, fontFamily: ANTON, fontWeight: 400, fontSize: 70, lineHeight: "90px", color: RENK.mercan,
                transform: `scale(${ds})`, opacity: da }}>{n.deger}</div>
              <div style={{ fontSize: 21, fontWeight: 500 }}>{n.alt}</div>
            </div>
          );
        })}
        <div style={{ transform: `scale(${hs})`, opacity: ha, width: 300, fontFamily: ANTON, fontSize: 40, lineHeight: 1.2, color: RENK.mercan }}>
          OR HIGHER =<br />HIGH BLOOD PRESSURE
        </div>
      </div>
    </>
  );
};

export default S05;
