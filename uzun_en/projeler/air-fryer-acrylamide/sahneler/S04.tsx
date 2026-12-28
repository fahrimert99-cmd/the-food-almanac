// Sahne 4 — kanal tanıtımı ve soru: air fryer aslında ne yapar?
import React from "react";
import { Baslik, Etiket, INTER, Kamera, MARKA, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tMarka = K(0, "Food Almanac"), tSoru = K(1, "what");
  const a1 = eout(ilerle(t, tMarka - 0.1, 0.5)) * sol(t, tSoru - 0.5);
  const a2 = eout(ilerle(t, tSoru - 0.25, 0.5));
  const kart = (a: number): React.CSSProperties => ({
    position: "absolute", left: 1070, top: 170, width: 790, height: 350, opacity: a, borderRadius: 30, background: kagit(0.96),
    border: `4px solid ${RENK.altin}`, boxShadow: "0 14px 34px rgba(48,40,34,0.24)",
  });
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1780])}>
        <Etiket t={t} bas={K(1, "air fryer")} capa={[430, 640]} konum={[240, 940 - 80]} metin="AIR FRYER" renk={RENK.yesil} />
      </Kamera>
      {a1 > 0 && (
        <div style={{ ...kart(a1), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
          <div style={{ width: 260, height: 6, background: RENK.altin }} />
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 70, color: RENK.lacivert, whiteSpace: "nowrap" }}>{MARKA.ad}</div>
          <div style={{ width: 260, height: 6, background: RENK.altin }} />
        </div>
      )}
      {a2 > 0 && <div style={kart(a2)} />}
      <Baslik t={t} bas={tSoru} metin="WHAT DOES AN" x={1465} y={250} boyut={84} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "air fryer")} metin="AIR FRYER" x={1465} y={345} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "actually")} metin="ACTUALLY DO?" x={1465} y={440} boyut={84} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S04;
