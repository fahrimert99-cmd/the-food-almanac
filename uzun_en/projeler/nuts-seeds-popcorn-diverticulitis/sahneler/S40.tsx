// Sahne 40 — kısa süreli adım; katı yemek ve antibiyotik kararı doktorda.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "Not everyone"), 0.55);
  const [sd, ad] = pop(t, K(2, "let a doctor"), 0.5);
  return (
    <>
      {/* pencere sağ alttaki imzayı dışarıda bırakır */}
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [70, 0, 1700], [110, 8, 1650])}>
        <Etiket t={t} bas={K(1, "solid food")} capa={[1430, 800]} konum={[1570, 580]} metin="SOLID FOOD" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "short-term")} metin="SHORT-TERM STEP" x={1860} y={190} boyut={92} renk={RENK.koyuYesil} hiza="sag" />
      <Not t={t} bas={K(0, "not a way")} metin="not a way to live" x={1860} y={255} hiza="sag" genislik={520} />
      <div style={{ position: "absolute", left: 1620, top: 390, width: 480, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 26, padding: "16px 10px 18px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
        <div style={{ fontSize: 34, letterSpacing: 2 }}>ANTIBIOTICS?</div>
        <div style={{ fontSize: 28, color: RENK.altin, marginTop: 4 }}>not everyone needs them</div>
        <div style={{ fontSize: 28, marginTop: 8, opacity: ad, transform: `scale(${sd})` }}>let a doctor decide</div>
      </div>
    </>
  );
};

export default S40;
