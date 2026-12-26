// Sahne 26 — ataklar: net fark yok; deneme küçük ve kısa; uzun vadeli etki açık soru.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[2].bas - 0.3;
  const kutu = (bas: number, metin: string, y: number, renk: string, bitis = 1e9) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1450, top: y, transform: `translateX(-50%) scale(${sc})`, opacity: al * sol(t, bitis),
        background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "12px 32px", fontFamily: INTER,
        fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.murekkep, whiteSpace: "nowrap",
        boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{metin}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1810])}>
        <Etiket t={t} bas={K(1, "short")} bitis={cikis} capa={[480, 330]} konum={[220, 330]} metin="SHORT: 28 DAYS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "small")} bitis={cikis} capa={[490, 760]} konum={[220, 760]} metin="SMALL TRIAL" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={0.05} bitis={cikis} metin="FLARES:" x={1450} y={175} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "clearly differ")} bitis={cikis} metin="NO CLEAR GAP" x={1450} y={292} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      {kutu(K(1, "not designed"), "NOT BUILT TO MEASURE ATTACKS", 400, RENK.mercan, cikis)}
      <Baslik t={t} bas={K(2, "over many months")} metin="OVER MONTHS?" x={1450} y={175} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "still possible")} metin="STILL POSSIBLE" x={1450} y={292} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      {kutu(K(2, "probably not"), "PROBABLY NOT VIA URIC ACID", 400, RENK.altin)}
    </>
  );
};

export default S26;
