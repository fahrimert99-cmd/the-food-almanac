// Sahne 24 — fark istatistiksel olarak anlamlı değil; fritöz daha sıcak ve uzun çalıştı; ölçümler eleştirildi.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik;
  const tAnlam = K(0, "not statistically"), tSans = K(0, "chance");
  const kart = (bas: number, ust: string, alt: string, y: number, renk: string) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: 1500, top: y, width: 620, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, padding: "16px 20px", textAlign: "center",
        fontFamily: INTER, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
        <div style={{ fontWeight: 800, fontSize: 32, color: renk }}>{ust}</div>
        <div style={{ fontWeight: 600, fontSize: 28, color: RENK.lacivert, marginTop: 4, opacity: eout(ilerle(t, tSans, 0.4)) }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [30, 30, 1860], [90, 60, 1760])}>
        <Etiket t={t} bas={K(1, "hotter")} bitis={c[2].bas - 0.2} capa={[800, 340]} konum={[350, 200]} metin="HOTTER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "longer")} bitis={c[2].bas - 0.2} capa={[950, 600]} konum={[1150, 880]} metin="LONGER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "questioning")} capa={[520, 420]} konum={[330, 230]} metin="QUESTIONED" renk={RENK.altin} />
      </Kamera>
      {b && <Baslik t={t} bas={0.3} metin={b.satirlar[0]} x={1500} y={230} boyut={100} renk={RENK.lacivert} hiza="orta" />}
      {b && <Baslik t={t} bas={K(2, "critique")} metin={b.satirlar[1]} x={1500} y={345} boyut={100} renk={RENK.mercan} hiza="orta" />}
      {kart(tAnlam, "NOT STATISTICALLY SIGNIFICANT", "could easily be chance", 440, RENK.altin)}
      {(() => {
        const [sc, al] = pop(t, c[1].bas, 0.5);
        return (
          <div style={{ position: "absolute", left: 1500, top: 620, transform: `translate(-50%,0) scale(${sc})`, opacity: al, background: RENK.lacivert,
            color: "#fff", borderRadius: 999, padding: "14px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 28, whiteSpace: "nowrap" }}>
            AIR FRYER vs. DEEP FRYER
          </div>
        );
      })()}
      {(() => {
        const [sc, al] = pop(t, K(2, "published"), 0.5);
        return (
          <div style={{ position: "absolute", left: 1500, top: 720, transform: `translate(-50%,0) scale(${sc})`, opacity: al, background: RENK.kagitAcik,
            border: `3px solid ${RENK.lacivert}`, color: RENK.lacivert, borderRadius: 999, padding: "12px 32px", fontFamily: INTER, fontWeight: 800,
            fontSize: 28, whiteSpace: "nowrap" }}>PUBLISHED CRITIQUE</div>
        );
      })()}
    </>
  );
};

export default S24;
